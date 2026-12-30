package com.neutrino.notes.core

import com.neutrino.notes.core.api.NotesApi
import com.neutrino.notes.core.lists.DriveListRemote
import com.neutrino.notes.core.lists.ListEdit
import com.neutrino.notes.core.lists.ListRemote
import com.neutrino.notes.core.lists.ListSession
import com.neutrino.notes.core.lists.ListSocketEvents
import com.neutrino.notes.core.lists.ListState
import com.neutrino.notes.core.lists.ListStore
import com.neutrino.notes.core.lists.ListsService
import com.neutrino.notes.core.lists.NeutrinoList
import com.neutrino.notes.core.model.NoteItem
import com.neutrino.notes.core.model.NotesSection
import com.neutrino.notes.core.model.ShareRole
import com.neutrino.notes.core.service.LinksService
import com.neutrino.notes.core.service.NoteContentService
import com.neutrino.notes.core.service.NotesDriveService
import com.neutrino.notes.core.service.OfflineStore
import com.neutrino.notes.core.service.SharingService
import com.neutrino.notes.core.service.SyncEngine
import com.neutrino.notes.core.service.TagsService
import com.neutrino.notes.core.service.VersionHistoryService
import com.neutrino.shared.core.MemorySessionStore
import com.neutrino.shared.core.api.AuthClient
import com.neutrino.shared.core.api.NeutrinoApps
import com.neutrino.shared.core.keys.DeviceKeyCheck
import com.neutrino.shared.core.keys.InMemoryKeyringStore
import com.neutrino.shared.core.keys.KeyManager
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import okhttp3.OkHttpClient
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Assume.assumeTrue
import org.junit.Test
import java.io.IOException
import java.nio.file.Files
import java.time.Instant
import java.util.UUID

/**
 * Against a real server, when `NEUTRINO_LIVE_URL` names one (a throwaway database with the
 * `neutrino-notes-android` migration, 00160). Registers two fresh accounts each run.
 */
@OptIn(ExperimentalCoroutinesApi::class)
class LiveServerTest {

    private class Account(url: String, name: String) {
        val http = OkHttpClient()
        val auth = AuthClient(NeutrinoApps.notes, http, MemorySessionStore(), url) { "JVM test - Neutrino Notes" }
        val api = NotesApi(http, auth)
        val keys = InMemoryKeyringStore()
        val email = "$name-${UUID.randomUUID().toString().take(8)}@example.com"
        lateinit var content: NoteContentService

        suspend fun setUp() {
            auth.register(email.substringBefore('-'), email, "correct horse battery")
            val check = DeviceKeyCheck(api, keys)
            KeyManager(api, keys, check).provision()
            content = NoteContentService(api, { keys.load(auth.userId!!) }, check)
        }
    }

    @Test
    fun theWholeAppAgainstARealServer() = runBlocking<Unit> {
        val url = System.getenv("NEUTRINO_LIVE_URL")
        assumeTrue("set NEUTRINO_LIVE_URL to run", url != null)
        val me = Account(url!!, "notes").apply { setUp() }
        val scope = CoroutineScope(SupervisorJob() + Dispatchers.Unconfined)
        val tmp = Files.createTempDirectory("live").toFile()
        val offline = OfflineStore(tmp, me.content)
        val drive = NotesDriveService(me.api, me.content, offline, scope) { true }

        // Create, list, save under the version guard, read back; a stale save is refused.
        val budget = drive.createNote("Budget", null)
        val plan = drive.createNote("Live Plan", null)
        assertEquals("Live Plan.md", plan.name)
        drive.load(NotesSection.MY_NOTES)
        assertTrue(drive.items(NotesSection.MY_NOTES).any { it.id == plan.id })
        val info = me.api.fileInfo(plan.id)!!
        assertEquals(ShareRole.OWNER, info.yourRole)
        val (_, dek) = me.content.loadContent(plan)
        val text = "# Plan\n\n- [ ] see [[Budget]]\n"
        val saved = me.content.saveContent(text, plan, dek, info.contentVersion)
        assertEquals(text, me.content.loadContent(plan).first)
        try {
            me.content.saveContent("stale", plan, dek, info.contentVersion)
            fail("a stale save should be refused")
        } catch (e: NotesApi.ContentVersionConflict) { }

        // The link graph: Plan links to Budget, so Budget's backlinks name Plan.
        val links = LinksService(me.api)
        links.updateLinksIgnoringFailure(plan.id, text)
        assertEquals(listOf(plan.id), links.loadBacklinks(budget.id).map { it.id })

        // Tags.
        val tags = TagsService(me.api, scope)
        val tag = tags.createTag("live-${UUID.randomUUID().toString().take(4)}")
        tags.loadTags(plan.id)
        tags.applyTags(setOf(tag.id), plan.id)
        assertEquals(listOf(tag.id), tags.loadTags(plan.id).map { it.id })
        assertEquals(listOf(plan.id), tags.notes(tag.id).map { it.id })

        // Versions.
        val history = VersionHistoryService(me.api, me.content)
        val version = history.saveVersion("# Plan v2\n", plan.copy(contentVersion = saved.contentVersion), dek, "named")
        assertTrue(history.listVersions(plan.id).any { it.id == version.id })
        assertEquals("# Plan v2\n", history.versionText(plan.id, version.id, dek))
        history.restore(version.id, plan.id)

        // An offline edit drains through the sync engine.
        offline.download(plan.copy(contentVersion = me.api.fileInfo(plan.id)!!.contentVersion))
        offline.writePendingEdit("offline edit", plan.id, dek)
        SyncEngine(offline, me.content, drive, scope, { id, t -> links.updateLinksIgnoringFailure(id, t) }) { true }.syncNow()
        assertEquals(0, offline.pendingEditCount)
        assertEquals("offline edit", me.content.loadContent(plan).first)

        // Sharing: another account gets access and a key it can open.
        val them = Account(url, "friend").apply { setUp() }
        val sharing = SharingService(me.api, me.content, scope) { me.auth.userId }
        val friend = sharing.lookupUser(them.email)
        val result = sharing.share(plan, friend, ShareRole.EDITOR)
        assertEquals(1, result.keysDelivered)
        sharing.loadPermissions(plan)
        assertTrue(sharing.permissions(plan).any { it.userId == friend.id && it.role == ShareRole.EDITOR })
        val theirDrive = NotesDriveService(them.api, them.content, OfflineStore(Files.createTempDirectory("live2").toFile(), them.content), scope) { true }
        theirDrive.load(NotesSection.SHARED)
        val shared = theirDrive.items(NotesSection.SHARED).first { it.id == plan.id }
        assertEquals(ShareRole.EDITOR, them.api.fileInfo(plan.id)!!.yourRole)
        assertEquals("offline edit", them.content.loadContent(shared).first)

        // Organising: rename keeps .md, star, trash.
        drive.rename(budget.id, "Budget 2026")
        delay(500)
        assertEquals("Budget 2026.md", me.api.fileInfo(budget.id)!!.name)
        drive.delete(budget.id)
        delay(500)
        assertNotNull(me.api.fileInfo(budget.id)?.deletedAt)
        tmp.deleteRecursively()
    }

    /** A list shared between two accounts: made, ticked live, changed without a signal, and sent. */
    @Test
    fun aListSharedByTwoPeople() = runBlocking<Unit> {
        val url = System.getenv("NEUTRINO_LIVE_URL")
        assumeTrue("set NEUTRINO_LIVE_URL to run", url != null)
        val main = Dispatchers.Default.limitedParallelism(1)
        withContext(main) {
            val scope = CoroutineScope(SupervisorJob() + main)
            fun lists(of: Account): Pair<ListsService, Switch> {
                val remote = Switch(DriveListRemote(of.api, of.content, DeviceKeyCheck(of.api, of.keys)))
                return ListsService(ListStore(Files.createTempDirectory("lists").toFile()), remote, scope, { of.auth.userId }, { of.api.profile().name }) to remote
            }
            suspend fun until(what: String, condition: () -> Boolean) {
                withTimeoutOrNull(20_000) { while (!condition()) delay(20) } ?: throw AssertionError("timed out: $what")
            }
            val me = Account(url!!, "lists").apply { setUp() }
            val them = Account(url, "friend").apply { setUp() }
            val (mine, network) = lists(me)
            val (theirs, _) = lists(them)
            mine.refresh()
            theirs.refresh()

            val entry = mine.create("Shopping")!!
            val ann = mine.open(entry.id)
            until("live") { ann.state.value.let { it.live == ListState.Live.LIVE && it.saved == ListState.Saved.SAVED } }
            ann.edit(ListEdit.Add("Milk"))

            val sharing = SharingService(me.api, me.content, scope) { me.auth.userId }
            val item = NoteItem(entry.id, entry.name, NoteItem.ItemType.FILE, entry.folderId, null, Instant.now(), mimeType = NeutrinoList.MIME)
            assertEquals(1, sharing.share(item, sharing.lookupUser(them.email), ShareRole.EDITOR).keysDelivered)

            theirs.refresh()
            assertTrue(theirs.store.entries.value.single { it.id == entry.id }.isShared)
            val bob = theirs.open(entry.id)
            fun names(s: ListSession) = s.shown.value?.visible.orEmpty().map { it.name }
            until("they see it") { names(bob) == listOf("Milk") && bob.state.value.live == ListState.Live.LIVE }
            bob.edit(ListEdit.Complete(bob.shown.value!!.visible[0].id, true))
            until("their tick arrives") { ann.shown.value!!.visible[0].isDone }
            assertEquals("friend", ann.shown.value!!.visible[0].completedBy?.name)
            until("saved") { ann.state.value.saved == ListState.Saved.SAVED }
            ann.close()
            ann.closed.await()

            network.isOn = false
            val offline = mine.open(entry.id)
            until("it opens from the phone") { names(offline) == listOf("Milk") }
            offline.edit(ListEdit.Add("Bread"))
            offline.close()
            assertTrue(offline.closed.await())
            bob.edit(ListEdit.Add("Tea"))
            until("saved") { bob.state.value.saved == ListState.Saved.SAVED }
            network.isOn = true
            mine.sendWaiting()
            assertTrue(mine.store.waiting.isEmpty())
            until("both changes are there") { names(bob).toSet() == setOf("Milk", "Bread", "Tea") }
            bob.close()
            bob.closed.await()

            mine.rename(entry.id, "Groceries")
            mine.refresh()
            assertEquals("Groceries", mine.store.entry(entry.id)?.name)
            mine.trash(entry.id)
            mine.refresh()
            assertTrue(mine.store.entries.value.isEmpty())
            scope.cancel()
        }
    }

    /** The real thing, with a signal that can go. */
    private class Switch(private val real: ListRemote) : ListRemote by real {
        var isOn = true
        private fun reach() { if (!isOn) throw IOException("no signal") }
        override suspend fun info(id: String) = run { reach(); real.info(id) }
        override suspend fun save(sealed: ByteArray, id: String, contentVersion: Long) = run { reach(); real.save(sealed, id, contentVersion) }
        override suspend fun connect(path: String, events: ListSocketEvents) = run { reach(); real.connect(path, events) }
    }
}
