package com.neutrino.notes.core.lists

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.boolean
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.int
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.long
import kotlinx.serialization.json.put

internal val listJson = Json { ignoreUnknownKeys = true; explicitNulls = false; encodeDefaults = true }

// ── The list ────────────────────────────────────────────────────────────────────────────────────

/** A person on an item: a Neutrino account by id, or any name. */
@Serializable
data class ListPerson(val userId: String? = null, val name: String? = null) {
    /** An account's name as it is now, if it is one of `people`. */
    fun nameIn(people: List<ListPerson>): String = people.firstOrNull { userId != null && it.userId == userId }?.name ?: name ?: "Someone"
}

@Serializable
data class ListEntry(
    val id: String,
    val name: String,
    val description: String? = null,
    /** A day, `2026-12-10`, or a moment, `2026-12-10T14:00:00.000Z`. */
    val due: String? = null,
    val completedAt: String? = null,
    val completedBy: ListPerson? = null,
    val owner: ListPerson? = null,
    val column: String? = null,
) {
    val isDone: Boolean get() = completedAt != null
}

@Serializable
enum class ListKind(val title: String) {
    @SerialName("checklist") CHECKLIST("Checklist"),
    @SerialName("numbered") NUMBERED("Numbered"),
    @SerialName("bulleted") BULLETED("Bulleted"),
    @SerialName("board") BOARD("Board");
    val wire: String get() = name.lowercase()
}

/** Where finished items go. */
@Serializable
enum class ListPlacement(val title: String) {
    @SerialName("inline") INLINE("Stay in place"),
    @SerialName("bottom") BOTTOM("Move to bottom"),
    @SerialName("hidden") HIDDEN("Hide");
    val wire: String get() = name.lowercase()
}

/**
 * A list as it is on the screen (`neutrino/agent_docs/lists-app.md`). Changes go to the engine as
 * [ListEdit]s and come back as a new one of these, so what this app doesn't know is never lost.
 */
@Serializable
data class NeutrinoList(val settings: Settings, val items: List<ListEntry>) {
    @Serializable
    data class Column(val id: String, val name: String)

    @Serializable
    data class Settings(
        val type: ListKind,
        val color: String,
        val icon: String? = null,
        val density: String,
        val completed: ListPlacement,
        val columns: List<Column> = emptyList(),
    )

    /** The column an item shows in: its own if there still is one, or the first. */
    fun columnOf(item: ListEntry): String? =
        if (settings.columns.any { it.id == item.column }) item.column else settings.columns.firstOrNull()?.id

    companion object {
        const val MIME = "application/x-neutrino-list"
        /** The names a list's colour can have. They are stored, so they are the web's. */
        val COLORS = listOf("gray", "red", "orange", "amber", "green", "teal", "blue", "indigo", "purple", "pink")
    }
}

// ── What the engine says ────────────────────────────────────────────────────────────────────────

@Serializable
data class ListPeer(val conn: Int, val userId: String = "", val name: String = "", val focus: String? = null)

@Serializable
data class ListState(
    val content: Content = Content.NONE,
    val saved: Saved = Saved.SAVED,
    val live: Live = Live.CONNECTING,
    val canEdit: Boolean = false,
    val canUndo: Boolean = false,
    val canRedo: Boolean = false,
    val peers: List<ListPeer> = emptyList(),
) {
    @Serializable
    enum class Content {
        @SerialName("none") NONE, @SerialName("ready") READY, @SerialName("gone") GONE,
        @SerialName("locked") LOCKED, @SerialName("unreadable") UNREADABLE,
    }
    /** `DEVICE`: changed, and only stored on this phone for now. */
    @Serializable
    enum class Saved { @SerialName("saved") SAVED, @SerialName("saving") SAVING, @SerialName("device") DEVICE }
    @Serializable
    enum class Live { @SerialName("connecting") CONNECTING, @SerialName("live") LIVE, @SerialName("offline") OFFLINE, @SerialName("closed") CLOSED }
}

/** What the engine asks for. `neutrino/specs/lists/README.md` says what each means. */
sealed interface ListCommand {
    data class Show(val list: NeutrinoList, val visible: List<String>) : ListCommand
    data class State(val state: ListState) : ListCommand
    object Load : ListCommand
    data class Save(val body: String, val contentVersion: Long) : ListCommand
    data class Keep(val body: String, val dirty: Boolean) : ListCommand
    data class Connect(val socket: Int, val path: String) : ListCommand
    data class Send(val socket: Int, val text: String) : ListCommand
    data class Disconnect(val socket: Int) : ListCommand
    data class Timer(val id: Int, val ms: Long) : ListCommand
    data class CancelTimer(val id: Int) : ListCommand
    data class Notice(val text: String) : ListCommand
    data class Closed(val dirty: Boolean) : ListCommand

    companion object {
        /** A command this app doesn't know is left out. */
        fun parse(json: String): List<ListCommand> = listJson.parseToJsonElement(json).jsonArray.mapNotNull { of(it.jsonObject) }

        private fun of(o: JsonObject): ListCommand? {
            fun text(key: String) = o.getValue(key).jsonPrimitive.content
            fun int(key: String) = o.getValue(key).jsonPrimitive.int
            fun flag(key: String) = o.getValue(key).jsonPrimitive.boolean
            return when (text("t")) {
                "list" -> Show(listJson.decodeFromJsonElement(o.getValue("list")), listJson.decodeFromJsonElement(o.getValue("visible")))
                "state" -> State(listJson.decodeFromJsonElement(o.getValue("state")))
                "load" -> Load
                "save" -> Save(text("body"), o.getValue("contentVersion").jsonPrimitive.long)
                "keep" -> Keep(text("body"), flag("dirty"))
                "connect" -> Connect(int("socket"), text("path"))
                "send" -> Send(int("socket"), text("text"))
                "disconnect" -> Disconnect(int("socket"))
                "timer" -> Timer(int("id"), o.getValue("ms").jsonPrimitive.long)
                "cancelTimer" -> CancelTimer(int("id"))
                "notice" -> Notice(text("text"))
                "closed" -> Closed(flag("dirty"))
                else -> null
            }
        }
    }
}

// ── What the engine is told ─────────────────────────────────────────────────────────────────────

sealed interface ListEdit {
    data class Add(val name: String, val column: String? = null) : ListEdit
    /** Sets a text field, or clears it with null: `name`, `description` or `due`. */
    data class Update(val item: String, val fields: Map<String, String?>) : ListEdit
    data class Owner(val item: String, val person: ListPerson?) : ListEdit
    data class Remove(val item: String) : ListEdit
    /** `before` null is the end. */
    data class Move(val item: String, val before: String?) : ListEdit
    data class Complete(val item: String, val done: Boolean) : ListEdit
    data class Place(val item: String, val column: String, val before: String? = null) : ListEdit
    data class Settings(val settings: Map<String, String?>) : ListEdit
    object Undo : ListEdit
    object Redo : ListEdit

    fun json(): JsonObject = when (this) {
        is Add -> op("add", "fields" to JsonObject(listOfNotNull("name" to JsonPrimitive(name), column?.let { "column" to JsonPrimitive(it) }).toMap()), "after" to JsonNull)
        is Update -> op("update", "item" to JsonPrimitive(item), "fields" to texts(fields))
        is Owner -> op("update", "item" to JsonPrimitive(item), "fields" to JsonObject(mapOf(
            "owner" to (person?.let { listJson.encodeToJsonElement(ListPerson.serializer(), it) } ?: JsonNull))))
        is Remove -> op("remove", "item" to JsonPrimitive(item))
        is Move -> op("move", "item" to JsonPrimitive(item), "before" to JsonPrimitive(before))
        is Complete -> op("complete", "item" to JsonPrimitive(item), "done" to JsonPrimitive(done))
        is Place -> op("place", "item" to JsonPrimitive(item), "column" to JsonPrimitive(column), "before" to JsonPrimitive(before))
        is Settings -> op("settings", "settings" to texts(settings))
        Undo -> op("undo")
        Redo -> op("redo")
    }

    private fun op(name: String, vararg fields: Pair<String, JsonElement>) = JsonObject(mapOf<String, JsonElement>("op" to JsonPrimitive(name)) + fields)
    private fun texts(fields: Map<String, String?>) = JsonObject(fields.mapValues { JsonPrimitive(it.value) })
}

sealed interface ListEvent {
    enum class LoadFailure { OFFLINE, GONE, LOCKED }
    enum class SaveFailure { OFFLINE, CONFLICT, FORBIDDEN, GONE }

    data class Edit(val edit: ListEdit) : ListEvent
    data class Loaded(val contentVersion: Long, val canEdit: Boolean, val body: String) : ListEvent
    data class LoadFailed(val reason: LoadFailure) : ListEvent
    data class Saved(val contentVersion: Long) : ListEvent
    data class SaveFailed(val reason: SaveFailure) : ListEvent
    data class SocketOpen(val socket: Int) : ListEvent
    data class SocketText(val socket: Int, val text: String) : ListEvent
    data class SocketClosed(val socket: Int, val code: Int, val reason: String) : ListEvent
    data class Timer(val id: Int) : ListEvent
    /** Which item this person has open. */
    data class Focus(val item: String?) : ListEvent
    /** The network or the app is back. */
    object Online : ListEvent
    /** The app is about to be out of sight. */
    object Pause : ListEvent
    object Close : ListEvent

    fun json(): JsonObject = buildJsonObject {
        when (val e = this@ListEvent) {
            is Edit -> { put("t", "edit"); put("edit", e.edit.json()) }
            is Loaded -> { put("t", "loaded"); put("contentVersion", e.contentVersion); put("canEdit", e.canEdit); put("body", e.body) }
            is LoadFailed -> { put("t", "loadFailed"); put("reason", e.reason.name.lowercase()) }
            is Saved -> { put("t", "saved"); put("contentVersion", e.contentVersion) }
            is SaveFailed -> { put("t", "saveFailed"); put("reason", e.reason.name.lowercase()) }
            is SocketOpen -> { put("t", "socketOpen"); put("socket", e.socket) }
            is SocketText -> { put("t", "socketText"); put("socket", e.socket); put("text", e.text) }
            is SocketClosed -> { put("t", "socketClosed"); put("socket", e.socket); put("code", e.code); put("reason", e.reason) }
            is Timer -> { put("t", "timer"); put("id", e.id) }
            is Focus -> { put("t", "focus"); put("item", e.item) }
            Online -> put("t", "online")
            Pause -> put("t", "pause")
            Close -> put("t", "close")
        }
    }
}
