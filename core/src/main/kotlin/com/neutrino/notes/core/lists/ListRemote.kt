package com.neutrino.notes.core.lists

import com.neutrino.notes.core.api.NotesApi
import com.neutrino.notes.core.model.ShareRole
import com.neutrino.notes.core.service.NoteContentService
import com.neutrino.notes.core.service.SealedFileKey
import com.neutrino.shared.core.api.DriveDate
import com.neutrino.shared.core.api.FileDto
import com.neutrino.shared.core.crypto.FileCrypto
import com.neutrino.shared.core.keys.DeviceKeyCheck
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.put
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response
import okhttp3.WebSocket
import okhttp3.WebSocketListener
import java.util.UUID
import java.util.concurrent.TimeUnit

data class ListInfo(val name: String, val contentVersion: Long, val canEdit: Boolean, val isShared: Boolean)

/** One connection of a list to the relay. */
interface ListSocket {
    fun send(text: String)
    fun close()
}

/** What happens to a [ListSocket]. Calls may come on any thread. */
interface ListSocketEvents {
    fun open()
    fun text(text: String)
    fun closed(code: Int, reason: String)
}

/** What lists need of the server. */
interface ListRemote {
    suspend fun lists(): List<ListStore.Entry>
    /** Null when the list is gone, or not this account's to read any more. */
    suspend fun info(id: String): ListInfo?
    /** This account's copy of the list's key, if there is one. */
    suspend fun key(id: String): SealedFileKey?
    /** Makes the key of a list of this account that has none yet. */
    suspend fun makeKey(id: String, folderId: String? = null): SealedFileKey
    suspend fun body(id: String): ByteArray
    /** Stores `sealed` if the list is still at `contentVersion` ([NotesApi.ContentVersionConflict]), and gives its new one. */
    suspend fun save(sealed: ByteArray, id: String, contentVersion: Long): Long
    suspend fun connect(path: String, events: ListSocketEvents): ListSocket
    fun unseal(id: String, key: SealedFileKey): ByteArray

    suspend fun create(name: String): ListStore.Entry
    suspend fun rename(id: String, name: String)
    suspend fun trash(id: String)
}

class DriveListRemote(private val api: NotesApi, private val content: NoteContentService, private val keyCheck: DeviceKeyCheck) : ListRemote {

    @Serializable
    private data class Page(val files: List<FileDto> = emptyList(), val total: Int? = null)

    /** An idle relay is normal: no read timeout, and pings keep NATs and the server from dropping it. */
    private val http: OkHttpClient = api.http.newBuilder().readTimeout(0, TimeUnit.SECONDS).pingInterval(30, TimeUnit.SECONDS).build()

    override suspend fun lists(): List<ListStore.Entry> {
        val own = ArrayList<FileDto>()
        while (true) {
            val page = api.json(Page.serializer(), api.get("/drive/files?mimeType=${NeutrinoList.MIME}&limit=$PAGE&offset=${own.size}"))
            own += page.files
            if (page.files.size < PAGE || own.size >= (page.total ?: Int.MAX_VALUE) || own.size >= 10_000) break
        }
        val shared = api.json(Page.serializer(), api.get("/drive/shared-with-me?type=list")).files
        return (own.map { entry(it, false) } + shared.map { entry(it, true) }).distinctBy { it.id }
    }

    override suspend fun info(id: String): ListInfo? {
        val info = api.fileInfo(id)?.takeIf { it.deletedAt == null } ?: return null
        return ListInfo(info.name, info.contentVersion ?: 1, info.yourRole == ShareRole.OWNER || info.yourRole == ShareRole.EDITOR, info.yourRole != ShareRole.OWNER)
    }

    override suspend fun key(id: String): SealedFileKey? = content.fetchSealedKey(id)

    override suspend fun makeKey(id: String, folderId: String?): SealedFileKey {
        key(id)?.let { return it }
        val (entry, version) = keyCheck.sealingVersion()
        val dek = FileCrypto.generateDek()
        val sealed = FileCrypto.sealDek(dek, entry.publicKey)
        api.setFileKey(id, sealed, version)
        api.sealToFolderRecipients(id, dek, folderId)
        return SealedFileKey(sealed, version)
    }

    override suspend fun body(id: String): ByteArray = api.download(id)

    override suspend fun save(sealed: ByteArray, id: String, contentVersion: Long): Long =
        api.autosave(id, "list.json", "application/octet-stream", sealed, contentVersion).contentVersion ?: (contentVersion + 1)

    override fun unseal(id: String, key: SealedFileKey): ByteArray = content.unsealDek(key, id)

    /** The token goes in a header: addresses end up in logs. */
    override suspend fun connect(path: String, events: ListSocketEvents): ListSocket {
        val request = Request.Builder().url(api.absolute(path)).header("Authorization", "Bearer ${api.auth.accessToken()}").build()
        val socket = http.newWebSocket(request, object : WebSocketListener() {
            override fun onOpen(webSocket: WebSocket, response: Response) = events.open()
            override fun onMessage(webSocket: WebSocket, text: String) = events.text(text)
            override fun onClosing(webSocket: WebSocket, code: Int, reason: String) {
                webSocket.close(1000, null)
                events.closed(code, reason)
            }
            override fun onFailure(webSocket: WebSocket, t: Throwable, response: Response?) = events.closed(1006, "")
        })
        return object : ListSocket {
            override fun send(text: String) { socket.send(text) }
            override fun close() { socket.close(1000, null) }
        }
    }

    /** A new list is an empty file with a key; opening it writes its first content. */
    override suspend fun create(name: String): ListStore.Entry {
        val file = api.json(FileDto.serializer(), api.method("POST", "/drive/files", buildJsonObject {
            put("id", UUID.randomUUID().toString()); put("name", name); put("mimeType", NeutrinoList.MIME)
        }))
        val key = makeKey(file.id, file.folderId)
        return entry(file, false).copy(sealedKey = key.sealed, keyVersion = key.keyVersion)
    }

    override suspend fun rename(id: String, name: String) { api.updateFile(id, name = name) }
    override suspend fun trash(id: String) = api.bulkTrash(listOf(id), emptyList())

    private fun entry(file: FileDto, isShared: Boolean) = ListStore.Entry(
        file.id, file.name, file.folderId, DriveDate.parse(file.updatedAt)?.toEpochMilli() ?: 0, isShared)

    private companion object { const val PAGE = 200 }
}
