package com.neutrino.notes.core.lists

import com.neutrino.notes.core.api.NotesApi
import com.neutrino.notes.core.service.SealedFileKey
import com.neutrino.shared.core.api.ApiException
import com.neutrino.shared.core.crypto.FileCrypto
import com.neutrino.shared.core.crypto.SecretStream
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.job
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.util.Base64
import java.util.logging.Logger

/**
 * One open list: carries out what [ListEngine] asks for, and tells it what came of that. `scope` is
 * one-threaded (the main thread); nothing here is cancelled before the engine has let go.
 */
class ListSession(
    val id: String,
    me: ListPerson,
    private val store: ListStore,
    private val remote: ListRemote,
    scope: CoroutineScope,
    /** Sends what waits and closes itself. */
    sync: Boolean = false,
) {
    /** The list, and the items to show, in order. Null until there is something to show. */
    data class Shown(val list: NeutrinoList, val visible: List<ListEntry>)

    private val log = Logger.getLogger("ListSession")
    private val _shown = MutableStateFlow<Shown?>(null)
    private val _state = MutableStateFlow(ListState())
    private val _failure = MutableStateFlow<String?>(null)
    val shown: StateFlow<Shown?> = _shown
    val state: StateFlow<ListState> = _state
    /** The engine failed, which nothing here can put right. */
    val failure: StateFlow<String?> = _failure
    val notice = MutableStateFlow<String?>(null)

    /** Completes when the engine has let go: whether something still waits to be sent. */
    val closed = CompletableDeferred<Boolean>()

    /** The list's key, once it is known. Read on the engine's thread too. */
    @Volatile private var dek: ByteArray? = null
    private val engine = ListEngine(
        seal = { text -> dek?.let { encode(SecretStream.encryptNeb1(decode(text), it)) }.orEmpty() },
        open = { text -> dek?.let { key -> runCatching { encode(FileCrypto.decryptFile(decode(text), key)) }.getOrNull() }.orEmpty() },
    )
    private val events = Channel<ListEvent>(Channel.UNLIMITED)
    /** Null while its connection is being made. One that isn't here is not wanted any more. */
    private val sockets = HashMap<Int, ListSocket?>()
    private val timers = HashMap<Int, Job>()
    /** What was started for the engine, all of which ends with it. */
    private val work: CoroutineScope = CoroutineScope(scope.coroutineContext + Job(scope.coroutineContext.job))

    init {
        work.launch {
            try {
                carryOut(engine.start(id, me, localCopy(), sync))
                for (event in events) {
                    carryOut(engine.handle(event))
                    if (closed.isCompleted) break
                }
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                log.severe("$e")
                _failure.value = "This list couldn’t be opened."
                end(store.entry(id)?.isWaiting == true)
            }
        }
    }

    fun edit(edit: ListEdit) = tell(ListEvent.Edit(edit))
    fun tell(event: ListEvent) { events.trySend(event) }

    /** Stores everything and lets go. The list is this session's until [closed]. */
    fun close() = tell(ListEvent.Close)

    private suspend fun carryOut(commands: List<ListCommand>) {
        for (command in commands) when (command) {
            is ListCommand.Show -> {
                val items = command.list.items.associateBy { it.id }
                _shown.value = Shown(command.list, command.visible.mapNotNull(items::get))
            }
            is ListCommand.State -> _state.value = command.state
            ListCommand.Load -> work.launch { tell(load()) }
            is ListCommand.Save -> work.launch { tell(save(command.body, command.contentVersion)) }
            is ListCommand.Keep -> keep(command.body, command.dirty)
            is ListCommand.Connect -> {
                sockets[command.socket] = null
                work.launch { connect(command.socket, command.path) }
            }
            is ListCommand.Send -> sockets[command.socket]?.send(command.text)
            is ListCommand.Disconnect -> sockets.remove(command.socket)?.close()
            is ListCommand.Timer -> timers[command.id] = work.launch {
                delay(command.ms)
                timers.remove(command.id)
                tell(ListEvent.Timer(command.id))
            }
            is ListCommand.CancelTimer -> timers.remove(command.id)?.cancel()
            is ListCommand.Notice -> notice.value = command.text
            is ListCommand.Closed -> end(command.dirty)
        }
    }

    private fun end(isWaiting: Boolean) {
        if (!closed.complete(isWaiting)) return
        events.close()
        sockets.values.forEach { it?.close() }
        sockets.clear()
        work.coroutineContext.job.cancel()
    }

    // ── What it asks for ────────────────────────────────────────────────────────────────────────

    private suspend fun localCopy(): ListEngine.Local? {
        val entry = store.entry(id) ?: return null
        val sealed = store.copy(id) ?: return null
        val key = runCatching { remote.unseal(id, SealedFileKey(entry.sealedKey ?: return null, entry.keyVersion)) }.getOrNull()
        val body = key?.let { text(sealed, it) }
        if (body == null) {
            log.warning("the copy of $id can't be opened")
            return null
        }
        dek = key
        return ListEngine.Local(body, entry.isWaiting)
    }

    private suspend fun load(): ListEvent = try {
        // The version before the content: see the engine's README.
        val info = remote.info(id)
        val key = info?.let { remote.key(id) ?: if (it.isShared) null else remote.makeKey(id) }
        val opened = key?.let { runCatching { remote.unseal(id, it) }.getOrNull() }
        val body = opened?.let { text(remote.body(id), it) }
        when {
            info == null -> ListEvent.LoadFailed(ListEvent.LoadFailure.GONE)
            key == null || body == null -> ListEvent.LoadFailed(ListEvent.LoadFailure.LOCKED)
            else -> {
                dek = opened
                store.update(id) { it.copy(name = info.name, isShared = info.isShared, sealedKey = key.sealed, keyVersion = key.keyVersion) }
                ListEvent.Loaded(info.contentVersion, info.canEdit, body)
            }
        }
    } catch (e: CancellationException) {
        throw e
    } catch (e: Exception) {
        log.fine("load: $e")
        ListEvent.LoadFailed(ListEvent.LoadFailure.OFFLINE)
    }

    private suspend fun save(body: String, contentVersion: Long): ListEvent = try {
        val version = remote.save(sealed(body), id, contentVersion)
        store.update(id) { it.copy(modifiedAt = System.currentTimeMillis()) }
        ListEvent.Saved(version)
    } catch (e: CancellationException) {
        throw e
    } catch (e: NotesApi.ContentVersionConflict) {
        ListEvent.SaveFailed(ListEvent.SaveFailure.CONFLICT)
    } catch (e: Exception) {
        ListEvent.SaveFailed(when ((e as? ApiException.Http)?.status) {
            403 -> ListEvent.SaveFailure.FORBIDDEN
            404 -> ListEvent.SaveFailure.GONE
            else -> ListEvent.SaveFailure.OFFLINE
        })
    }

    private suspend fun keep(body: String, isWaiting: Boolean) {
        if (dek == null) return
        try {
            store.keep(sealed(body), id, isWaiting)
        } catch (e: java.io.IOException) {
            log.severe("keep: $e")
            notice.value = "This phone couldn’t store the list."
        }
    }

    private suspend fun connect(id: Int, path: String) {
        val socket = try {
            remote.connect(path, object : ListSocketEvents {
                override fun open() = tell(ListEvent.SocketOpen(id))
                override fun text(text: String) = tell(ListEvent.SocketText(id, text))
                override fun closed(code: Int, reason: String) = tell(ListEvent.SocketClosed(id, code, reason))
            })
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            return tell(ListEvent.SocketClosed(id, 1006, ""))
        }
        // The engine may have given up on it meanwhile.
        if (id in sockets) sockets[id] = socket else socket.close()
    }

    private suspend fun sealed(body: String): ByteArray {
        val dek = checkNotNull(dek)
        return withContext(Dispatchers.Default) { SecretStream.encryptNeb1(body.toByteArray(), dek) }
    }

    companion object {
        /** The decrypted file. Nothing is an empty new list, and a list from before encryption is read as it is. */
        fun text(stored: ByteArray, dek: ByteArray): String? {
            if (stored.isEmpty()) return ""
            val plain = runCatching { FileCrypto.decryptFile(stored, dek) }.getOrNull() ?: stored.takeIf { it[0] == '{'.code.toByte() } ?: return null
            return runCatching { plain.decodeToString(throwOnInvalidSequence = true) }.getOrNull()
        }

        private fun encode(bytes: ByteArray) = Base64.getEncoder().encodeToString(bytes)
        private fun decode(text: String) = Base64.getDecoder().decode(text)
    }
}
