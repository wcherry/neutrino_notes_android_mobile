package com.neutrino.notes.core.lists

import com.neutrino.notes.core.service.SealedFileKey
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import java.util.logging.Logger

/**
 * The lists of this account: which there are, the ones that are open, and what waits to be sent.
 * Main-thread confined; `scope` is the app's, on that thread.
 *
 * @param account who is signed in, or null
 * @param myName asks the server for this person's name, which is stored with what they tick
 */
class ListsService(
    val store: ListStore,
    private val remote: ListRemote,
    private val scope: CoroutineScope,
    private val account: () -> String?,
    private val myName: suspend () -> String,
) {
    private val log = Logger.getLogger("ListsService")
    private val _isLoading = MutableStateFlow(false)
    val isLoading: StateFlow<Boolean> = _isLoading
    val error = MutableStateFlow<String?>(null)
    var me = ListPerson()
        private set

    /** An engine per list, whether on the screen or sending in the background: never two on one list. */
    private val sessions = HashMap<String, ListSession>()
    private val opening = Mutex()
    private val sending = Mutex()

    /** After signing in or out, and when the process starts. */
    fun useAccount() {
        val account = account()
        if (account == store.account) return
        sessions.values.forEach { it.close() }
        me = ListPerson(userId = account)
        store.use(account)
    }

    /** The network is back, or the app is. */
    fun isBack() {
        if (store.account == null) return
        sessions.values.forEach { it.tell(ListEvent.Online) }
        scope.launch { sendWaiting() }
    }

    /** The app went out of sight: open lists are stored now rather than in a moment. */
    fun isLeaving() = sessions.values.forEach { it.tell(ListEvent.Pause) }

    // ── Which lists there are ───────────────────────────────────────────────────────────────────

    suspend fun refresh() {
        useAccount()
        val account = store.account ?: return
        _isLoading.value = true
        try {
            val listed = remote.lists()
            if (store.account != account) return
            store.merge(listed)
            error.value = null
            if (me.name == null) me = me.copy(name = myName().ifEmpty { null })
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            // Without a signal, the lists on the phone are what there is, and they are on the screen.
            if (store.entries.value.isEmpty()) error.value = e.message
            return
        } finally {
            _isLoading.value = false
        }
        updateCopies(account)
    }

    /** Copies of the lists that changed most lately, so that lists nobody opened yet work offline too. */
    private suspend fun updateCopies(account: String) {
        val old = store.entries.value.filter { !it.isWaiting && it.id !in sessions && (it.copiedAt ?: 0) < it.modifiedAt }
            .sortedByDescending { it.modifiedAt }.take(COPIES_PER_REFRESH)
        for (entry in old) {
            try {
                // Making a key is for when the list is opened.
                val key = entry.sealedKey?.let { SealedFileKey(it, entry.keyVersion) } ?: remote.key(entry.id) ?: continue
                val body = remote.body(entry.id)
                // It may have been opened, and changed, while this was on its way.
                if (store.account != account) return
                if (body.isEmpty() || entry.id in sessions || store.entry(entry.id)?.isWaiting != false) continue
                store.update(entry.id) { it.copy(sealedKey = key.sealed, keyVersion = key.keyVersion) }
                store.keep(body, entry.id, isWaiting = false)
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                log.fine("updateCopies: $e")
                return
            }
        }
    }

    suspend fun create(name: String): ListStore.Entry? = attempt("A new list needs a connection.") {
        remote.create(name).also(store::add)
    }

    suspend fun rename(id: String, name: String) {
        val old = store.entry(id)?.name ?: return
        if (old == name) return
        store.update(id) { it.copy(name = name) }
        attempt("The list couldn’t be renamed.") { remote.rename(id, name) } ?: store.update(id) { it.copy(name = old) }
    }

    suspend fun trash(id: String) {
        attempt("The list couldn’t be moved to the Trash.") {
            remote.trash(id)
            sessions[id]?.let { it.close(); it.closed.await() }
            store.remove(id)
        }
    }

    private suspend fun <T> attempt(failed: String, run: suspend () -> T): T? = try {
        run()
    } catch (e: CancellationException) {
        throw e
    } catch (e: Exception) {
        error.value = "$failed ${e.message.orEmpty()}".trim()
        null
    }

    // ── Opening ─────────────────────────────────────────────────────────────────────────────────

    /** The session of a list that is now on the screen. It belongs to that screen, which closes it. */
    suspend fun open(id: String): ListSession = start(id, sync = false)

    private suspend fun start(id: String, sync: Boolean): ListSession = opening.withLock {
        // One that is sending, or being closed, still has the list.
        sessions[id]?.let { it.close(); it.closed.await() }
        val session = ListSession(id, me, store, remote, scope, sync)
        sessions[id] = session
        scope.launch {
            val isWaiting = session.closed.await()
            if (sessions[id] === session) sessions.remove(id)
            if (isWaiting && !sync) sendWaiting()
        }
        session
    }

    /** Sends what lists that aren't open have waiting, one after the other. */
    suspend fun sendWaiting() {
        useAccount()
        // Another call is at it already, and this one is done when that is.
        if (!sending.tryLock()) return sending.withLock { }
        try {
            for (entry in store.waiting) if (entry.id !in sessions) start(entry.id, sync = true).closed.await()
        } finally {
            sending.unlock()
        }
    }

    private companion object { const val COPIES_PER_REFRESH = 50 }
}
