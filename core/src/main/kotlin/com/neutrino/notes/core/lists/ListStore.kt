package com.neutrino.notes.core.lists

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.withContext
import kotlinx.serialization.Serializable
import kotlinx.serialization.builtins.ListSerializer
import java.io.File
import java.util.logging.Logger

/**
 * The lists this phone knows of, and a copy of each, so that they open without a signal.
 *
 * Laid out as `<account>/index.json` and `<account>/<list id>.bin`. A copy is encrypted with the
 * list's own key, like the stored file, and that key is kept sealed. Names are as readable as they
 * are on the server. Main-thread confined.
 */
class ListStore(private val root: File) {

    @Serializable
    data class Entry(
        val id: String,
        val name: String,
        val folderId: String? = null,
        /** Epoch milliseconds. */
        val modifiedAt: Long,
        val isShared: Boolean = false,
        /** This account's copy of the key, and which of its keys opens it. */
        val sealedKey: String? = null,
        val keyVersion: Int = 1,
        /** When the copy is from; null when there is none. */
        val copiedAt: Long? = null,
        /** The copy has changes that were not sent yet. */
        val isWaiting: Boolean = false,
    )

    private val log = Logger.getLogger("ListStore")
    private val _entries = MutableStateFlow<List<Entry>>(emptyList())
    val entries: StateFlow<List<Entry>> = _entries

    var account: String? = null
        private set
    private val directory: File? get() = account?.let { File(root, it) }

    /** Shows the lists of `account`. Each has its own, so that nobody sees the last one's after signing in. */
    fun use(account: String?) {
        if (account == this.account) return
        this.account = account
        _entries.value = emptyList()
        val directory = directory ?: return
        directory.mkdirs()
        val index = File(directory, INDEX)
        if (index.exists()) runCatching { listJson.decodeFromString(ListSerializer(Entry.serializer()), index.readText()) }
            .onSuccess { _entries.value = it }.onFailure { log.warning("the index can't be read: $it") }
    }

    fun entry(id: String): Entry? = entries.value.firstOrNull { it.id == id }
    val waiting: List<Entry> get() = entries.value.filter { it.isWaiting }

    /** Takes in what the server lists now. One it no longer has goes, unless it has something to send. */
    fun merge(listed: List<Entry>) {
        val known = entries.value.associateBy { it.id }
        val ids = listed.mapTo(HashSet()) { it.id }
        val (kept, gone) = entries.value.filter { it.id !in ids }.partition { it.isWaiting }
        gone.forEach { copyFile(it.id)?.delete() }
        set(listed.map { new ->
            known[new.id]?.copy(name = new.name, folderId = new.folderId, modifiedAt = new.modifiedAt, isShared = new.isShared) ?: new
        } + kept)
    }

    fun update(id: String, change: (Entry) -> Entry) = set(entries.value.map { if (it.id == id) change(it) else it })

    fun add(entry: Entry) = set(entries.value.filter { it.id != entry.id } + entry)

    fun remove(id: String) {
        copyFile(id)?.delete()
        set(entries.value.filter { it.id != id })
    }

    // ── Copies ──────────────────────────────────────────────────────────────────────────────────

    suspend fun copy(id: String): ByteArray? {
        val file = copyFile(id) ?: return null
        return withContext(Dispatchers.IO) { if (file.exists()) file.readBytes() else null }
    }

    /** Puts `sealed` in place of the last copy, whole or not at all. */
    suspend fun keep(sealed: ByteArray, id: String, isWaiting: Boolean) {
        val file = copyFile(id) ?: return
        withContext(Dispatchers.IO) { replace(file, sealed) }
        update(id) { it.copy(isWaiting = isWaiting, copiedAt = System.currentTimeMillis()) }
    }

    private fun copyFile(id: String) = directory?.let { File(it, "$id.bin") }

    private fun set(entries: List<Entry>) {
        if (entries == _entries.value) return
        _entries.value = entries
        val directory = directory ?: return
        runCatching { replace(File(directory, INDEX), listJson.encodeToString(ListSerializer(Entry.serializer()), entries).toByteArray()) }
            .onFailure { log.warning("the index can't be written: $it") }
    }

    private fun replace(file: File, bytes: ByteArray) {
        val new = File(file.parentFile, file.name + ".new")
        new.outputStream().use { it.write(bytes); it.fd.sync() }
        if (!new.renameTo(file)) throw java.io.IOException("couldn't replace ${file.name}")
    }

    private companion object { const val INDEX = "index.json" }
}
