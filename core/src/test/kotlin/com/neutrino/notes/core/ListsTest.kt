package com.neutrino.notes.core

import com.neutrino.notes.core.api.NotesApi
import com.neutrino.notes.core.lists.ListDue
import com.neutrino.notes.core.lists.ListEdit
import com.neutrino.notes.core.lists.ListEntry
import com.neutrino.notes.core.lists.ListInfo
import com.neutrino.notes.core.lists.ListKind
import com.neutrino.notes.core.lists.ListPerson
import com.neutrino.notes.core.lists.ListRemote
import com.neutrino.notes.core.lists.ListSession
import com.neutrino.notes.core.lists.ListSocket
import com.neutrino.notes.core.lists.ListSocketEvents
import com.neutrino.notes.core.lists.ListState
import com.neutrino.notes.core.lists.ListStore
import com.neutrino.notes.core.lists.ListsService
import com.neutrino.notes.core.service.SealedFileKey
import com.neutrino.shared.core.crypto.FileCrypto
import com.neutrino.shared.core.crypto.SecretStream
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.buildJsonArray
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.int
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.put
import org.junit.After
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.IOException
import java.nio.file.Files
import java.time.ZoneId
import java.time.ZonedDateTime
import java.util.Locale

/**
 * Lists on two phones, against a stand-in for the file API and the relay. The merging itself is the
 * web's code, tested there; this is about running it here, in Rhino, with this app's encryption,
 * storage and timers.
 */
@OptIn(ExperimentalCoroutinesApi::class)
class ListsTest {

    private val main = Dispatchers.Default.limitedParallelism(1)
    private val scope = CoroutineScope(SupervisorJob() + main)
    private val folders = ArrayList<java.io.File>()

    @After fun tearDown() { scope.cancel(); folders.forEach { it.deleteRecursively() } }

    // ── Stand-ins ───────────────────────────────────────────────────────────────────────────────

    /** One list, stored and relayed encrypted. */
    private class Server {
        val dek = FileCrypto.generateDek()
        var body = ByteArray(0)
        var version = 1L
        var canEdit = true
        val updates = ArrayList<JsonObject>()
        val sockets = ArrayList<Socket>()
        val stored get() = ListSession.text(body, dek).orEmpty()

        fun receive(text: String, from: Socket) {
            val msg = Json.parseToJsonElement(text).jsonObject
            when (msg["t"]?.jsonPrimitive?.content) {
                "hello" -> {
                    val since = msg.getValue("since").jsonPrimitive.int
                    from.isSynced = true
                    from.say(buildJsonObject {
                        put("t", "sync"); put("updates", buildJsonArray { updates.filter { it.getValue("seq").jsonPrimitive.int > since }.forEach(::add) })
                        put("head", updates.size)
                    })
                }
                "update" -> {
                    val update = buildJsonObject { put("t", "update"); put("seq", updates.size + 1); put("from", "someone"); put("data", msg.getValue("data")) }
                    updates += update
                    sockets.filter { it !== from && it.isSynced }.forEach { it.say(update) }
                    from.say(buildJsonObject { put("t", "ack"); put("id", msg.getValue("id")); put("seq", updates.size) })
                }
                "awareness" -> sockets.filter { it !== from && it.isSynced }.forEach {
                    it.say(buildJsonObject { put("t", "awareness"); put("conn", sockets.indexOf(from)); put("from", "u"); put("data", msg.getValue("data")) })
                }
            }
        }
    }

    private class Socket(val server: Server, val events: ListSocketEvents) : ListSocket {
        var isSynced = false
        init { server.sockets += this; events.open() }
        fun say(msg: JsonObject) = events.text(msg.toString())
        override fun send(text: String) = server.receive(text, this)
        override fun close() { isSynced = false }
    }

    private inner class Phone(val name: String, val server: Server) : ListRemote {
        val folder = Files.createTempDirectory("lists").toFile().also { folders += it }
        val store = ListStore(folder)
        var hasSignal = true
        val service = ListsService(store, this, scope, { name }, { "Name of $name" })
        private fun reach() { if (!hasSignal) throw IOException("no signal") }

        override suspend fun lists(): List<ListStore.Entry> { reach(); return listOf(ListStore.Entry("f", "Shopping", modifiedAt = 1)) }
        override suspend fun info(id: String): ListInfo { reach(); return ListInfo("Shopping", server.version, server.canEdit, false) }
        override suspend fun key(id: String) = SealedFileKey("sealed", 1)
        override suspend fun makeKey(id: String, folderId: String?) = key(id)
        override suspend fun body(id: String): ByteArray { reach(); return server.body }
        override suspend fun save(sealed: ByteArray, id: String, contentVersion: Long): Long {
            reach()
            if (contentVersion != server.version) throw NotesApi.ContentVersionConflict(server.version)
            server.body = sealed
            return ++server.version
        }
        override suspend fun connect(path: String, events: ListSocketEvents): ListSocket {
            assertEquals("/api/v1/relay/f", path)
            reach()
            return Socket(server, events)
        }
        override fun unseal(id: String, key: SealedFileKey) = server.dek
        override suspend fun create(name: String): ListStore.Entry { reach(); return ListStore.Entry("new", name, modifiedAt = 2) }
        override suspend fun rename(id: String, name: String) = reach()
        override suspend fun trash(id: String) = reach()

        suspend fun open(): ListSession { service.refresh(); return service.open("f") }
    }

    private suspend fun until(what: String, condition: () -> Boolean) {
        withTimeoutOrNull(15_000) { while (!condition()) delay(10) } ?: throw AssertionError("timed out: $what")
    }
    private val ListSession.names get() = shown.value?.visible.orEmpty().map { it.name }
    private val ListSession.isSettled get() = state.value.let { it.live == ListState.Live.LIVE && it.saved == ListState.Saved.SAVED }
    private fun ByteArray.holds(text: String) = String(this, Charsets.ISO_8859_1).contains(text)

    private fun test(run: suspend () -> Unit) = runBlocking { withContext(main) { run() } }

    // ── Tests ───────────────────────────────────────────────────────────────────────────────────

    @Test
    fun aTickShowsOnTheOtherPhoneAndIsStoredEncrypted() = test {
        val server = Server()
        val ann = Phone("ann", server).open()
        val bob = Phone("bob", server).open()
        until("both are live") { ann.isSettled && bob.isSettled }

        ann.edit(ListEdit.Add("Milk 🥛"))
        until("the item arrives") { bob.names == listOf("Milk 🥛") }
        ann.edit(ListEdit.Complete(bob.shown.value!!.visible[0].id, true))
        until("the tick arrives") { bob.shown.value!!.visible[0].isDone }
        assertEquals(ListPerson("ann", "Name of ann"), bob.shown.value!!.visible[0].completedBy)
        until("ann is seen") { bob.state.value.peers.map { it.name } == listOf("Name of ann") }

        until("it is stored") { ann.isSettled && server.stored.contains("completedAt") }
        assertFalse(server.body.holds("Milk"))
        ann.close()
        bob.close()
        assertFalse(ann.closed.await())
        assertFalse(bob.closed.await())
    }

    @Test
    fun changesWithoutASignalAreKeptEncryptedAndSentLater() = test {
        val server = Server()
        val phone = Phone("ann", server)
        val first = phone.open()
        until("live") { first.isSettled }
        first.edit(ListEdit.Add("Milk"))
        until("saved") { first.isSettled && server.stored.contains("Milk") }
        first.close()
        first.closed.await()

        phone.hasSignal = false
        val offline = phone.open()
        until("it opens from the phone") { offline.names == listOf("Milk") }
        offline.edit(ListEdit.Add("Eggs"))
        offline.close()
        assertTrue(offline.closed.await())
        assertTrue(phone.store.entry("f")!!.isWaiting)
        assertFalse(phone.store.copy("f")!!.holds("Eggs"))

        // The process may have ended since.
        val again = ListStore(phone.folder).apply { use("ann") }
        assertTrue(again.waiting.single().isWaiting)

        val bob = Phone("bob", server).open()
        until("bob is live") { bob.isSettled }
        phone.hasSignal = true
        phone.service.isBack()
        until("bob has it") { bob.names == listOf("Milk", "Eggs") }
        until("nothing waits") { phone.store.waiting.isEmpty() }
        assertTrue(server.stored.contains("Eggs"))
    }

    @Test
    fun aViewerChangesNothing() = test {
        val server = Server()
        val ann = Phone("ann", server).open()
        until("live") { ann.isSettled }
        server.canEdit = false
        val bob = Phone("bob", server).open()
        until("bob is live") { bob.state.value.live == ListState.Live.LIVE }
        assertFalse(bob.state.value.canEdit)
        bob.edit(ListEdit.Add("No"))
        ann.edit(ListEdit.Add("Yes"))
        until("the item arrives") { bob.names == listOf("Yes") }
    }

    @Test
    fun aListWhoseKeyIsNotHereIsNotWrittenOver() = test {
        val server = Server()
        server.body = SecretStream.encryptNeb1("{}".toByteArray(), FileCrypto.generateDek())
        val before = server.body
        val session = Phone("ann", server).let { it.service.refresh(); it.service.open("f") }
        until("it says so") { session.state.value.content == ListState.Content.LOCKED }
        session.edit(ListEdit.Add("x"))
        session.close()
        session.closed.await()
        assertArrayEquals(before, server.body)
    }

    @Test
    fun everyEditReachesTheEngine() = test {
        val session = Phone("ann", Server()).open()
        until("ready") { session.state.value.canEdit }
        listOf("a", "b", "c").forEach { session.edit(ListEdit.Add(it)) }
        until("three items") { session.names == listOf("a", "b", "c") }
        val (a, b, c) = session.shown.value!!.visible.map { it.id }
        session.edit(ListEdit.Move(c, before = a))
        until("moved") { session.names == listOf("c", "a", "b") }
        session.edit(ListEdit.Update(a, mapOf("due" to "2027-01-02", "description" to "x")))
        session.edit(ListEdit.Owner(a, ListPerson(name = "Zoe")))
        session.edit(ListEdit.Update(a, mapOf("description" to null)))
        until("changed") { session.shown.value!!.visible[1].let { it.due == "2027-01-02" && it.owner == ListPerson(name = "Zoe") && it.description == null } }
        session.edit(ListEdit.Settings(mapOf("type" to "board", "icon" to "🛒")))
        session.edit(ListEdit.Place(b, "done"))
        until("a board") { session.shown.value!!.list.let { l -> l.settings.type == ListKind.BOARD && l.settings.icon == "🛒" && l.items.first { it.id == b }.isDone } }
        session.edit(ListEdit.Settings(mapOf("icon" to null)))
        until("no icon") { session.shown.value!!.list.settings.icon == null }
        // Edits this close together would be undone together.
        delay(600)
        session.edit(ListEdit.Remove(a))
        until("removed") { session.shown.value!!.list.items.size == 2 }
        session.edit(ListEdit.Undo)
        until("undone") { session.shown.value!!.list.items.size == 3 }
        session.edit(ListEdit.Redo)
        until("redone") { session.shown.value!!.list.items.size == 2 }
        assertNull(session.failure.value)
    }

    @Test
    fun openingAListAgainWaitsForTheLastOneToLetGo() = test {
        val phone = Phone("ann", Server())
        val first = phone.open()
        until("live") { first.isSettled }
        first.edit(ListEdit.Add("Milk"))
        val second = phone.service.open("f")
        assertTrue(first.closed.isCompleted)
        until("nothing is lost") { second.names == listOf("Milk") }
    }

    @Test
    fun aBigListStaysQuick() = test {
        val phone = Phone("ann", Server())
        val session = phone.open()
        until("live") { session.isSettled }
        repeat(300) { session.edit(ListEdit.Add("Item number $it")) }
        until("all there") { session.names.size == 300 && session.isSettled }
        val start = System.nanoTime()
        session.edit(ListEdit.Complete(session.shown.value!!.visible[150].id, true))
        until("ticked") { session.shown.value!!.visible[150].isDone }
        val ms = (System.nanoTime() - start) / 1_000_000
        println("a tick in a list of 300: $ms ms")
        assertTrue("$ms ms", ms < 1_000)
    }

    @Test
    fun anotherAccountSeesNothingAndAWaitingListStays() = test {
        val folder = Files.createTempDirectory("lists").toFile().also { folders += it }
        val store = ListStore(folder)
        store.use("ann")
        store.merge(listOf(ListStore.Entry("a", "A", modifiedAt = 1), ListStore.Entry("b", "B", modifiedAt = 1)))
        store.keep(byteArrayOf(1), "a", isWaiting = true)
        store.keep(byteArrayOf(2), "b", isWaiting = false)
        store.use("bob")
        assertTrue(store.entries.value.isEmpty())
        assertNull(store.copy("a"))

        val again = ListStore(folder).apply { use("ann") }
        assertArrayEquals(byteArrayOf(1), again.copy("a"))
        again.merge(emptyList())
        assertEquals(listOf("a"), again.entries.value.map { it.id })
        assertNull(again.copy("b"))
    }

    @Test
    fun dueDates() {
        val now = ZonedDateTime.of(2026, 12, 30, 15, 0, 0, 0, ZoneId.of("Europe/Berlin"))
        assertEquals("Today", ListDue.label("2026-12-30", now))
        assertEquals("Tomorrow", ListDue.label("2026-12-31", now))
        assertEquals("Yesterday", ListDue.label("2026-12-29", now))
        assertEquals("3 Dec", ListDue.label("2026-12-03", now, Locale.US))
        assertTrue(ListDue.label("2027-02-03", now, Locale.US).contains("2027"))
        val moment = "2027-02-03T14:30:00.000Z"
        assertEquals(moment, ListDue.text(ListDue.date(moment)!!))
        val item = ListEntry("1", "", due = "2026-12-29")
        assertTrue(ListDue.isOverdue(item, now))
        assertFalse(ListDue.isOverdue(item.copy(completedAt = moment), now))
        assertFalse(ListDue.isOverdue(item.copy(due = "2026-12-30"), now))
    }
}
