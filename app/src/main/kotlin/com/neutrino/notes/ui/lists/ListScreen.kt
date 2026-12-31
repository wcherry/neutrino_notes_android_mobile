package com.neutrino.notes.ui.lists

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGesturesAfterLongPress
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Redo
import androidx.compose.material.icons.automirrored.filled.Undo
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.CalendarToday
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.DragHandle
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.PersonAdd
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material.icons.outlined.Circle
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.CustomAccessibilityAction
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.customActions
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.zIndex
import com.neutrino.notes.core.lists.ListDue
import com.neutrino.notes.core.lists.ListEdit
import com.neutrino.notes.core.lists.ListEntry
import com.neutrino.notes.core.lists.ListEvent
import com.neutrino.notes.core.lists.ListKind
import com.neutrino.notes.core.lists.ListPerson
import com.neutrino.notes.core.lists.ListSession
import com.neutrino.notes.core.lists.ListState
import com.neutrino.notes.core.lists.NeutrinoList
import com.neutrino.notes.core.model.NoteItem
import com.neutrino.notes.graph
import com.neutrino.notes.ui.PageBar
import com.neutrino.notes.ui.Unavailable
import com.neutrino.notes.ui.editor.ShareDialog
import com.neutrino.shared.android.ui.linesUnlessLarge
import java.time.Instant

/** Opens a list, and closes it when the screen goes. */
@Composable
fun ListScreen(id: String, onBack: () -> Unit) {
    val graph = LocalContext.current.graph
    var session by remember { mutableStateOf<ListSession?>(null) }
    LaunchedEffect(Unit) { session = graph.lists.open(id) }
    DisposableEffect(Unit) { onDispose { session?.close() } }
    val open = session
    if (open == null) Column(Modifier.fillMaxSize()) {
        PageBar(graph.lists.store.entry(id)?.name.orEmpty(), onBack)
        Loading()
    } else OpenList(open, onBack)
}

@Composable
private fun Loading() = Box(Modifier.fillMaxSize()) { CircularProgressIndicator(Modifier.align(Alignment.Center)) }

@Composable
private fun OpenList(session: ListSession, onBack: () -> Unit) {
    val graph = LocalContext.current.graph
    val entries by graph.lists.store.entries.collectAsState()
    val shown by session.shown.collectAsState()
    val state by session.state.collectAsState()
    val failure by session.failure.collectAsState()
    val notice by session.notice.collectAsState()
    val permissions by graph.sharing.permissions.collectAsState()
    var details by remember { mutableStateOf<String?>(null) }
    var settings by remember { mutableStateOf(false) }
    var sharing by remember { mutableStateOf(false) }
    var menu by remember { mutableStateOf(false) }

    val entry = entries.firstOrNull { it.id == session.id }
    val isShared = entry?.isShared == true
    val item = NoteItem(session.id, entry?.name.orEmpty(), NoteItem.ItemType.FILE, entry?.folderId, null,
        Instant.ofEpochMilli(entry?.modifiedAt ?: 0), mimeType = NeutrinoList.MIME, isShared = isShared)
    LaunchedEffect(isShared) { if (!isShared) graph.sharing.loadPermissions(item) }
    // Who an item can be for: this account, and everyone the list is shared with.
    val people = (listOf(graph.lists.me) + permissions[session.id].orEmpty().map { ListPerson(it.userId, it.displayName) })
        .filter { it.userId != null && it.name != null }.distinctBy { it.userId }

    val list = shown?.list
    val accent = ListColors.of(list?.settings?.color)
    Column(Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.ime.union(WindowInsets.navigationBars))) {
        PageBar(entry?.name.orEmpty(), onBack) {
            if (state.canEdit) {
                IconButton(onClick = { session.edit(ListEdit.Undo) }, enabled = state.canUndo) { Icon(Icons.AutoMirrored.Filled.Undo, "Undo") }
                IconButton(onClick = { session.edit(ListEdit.Redo) }, enabled = state.canRedo) { Icon(Icons.AutoMirrored.Filled.Redo, "Redo") }
                Box {
                    IconButton(onClick = { menu = true }) { Icon(Icons.Filled.MoreVert, "More") }
                    DropdownMenu(menu, { menu = false }) {
                        DropdownMenuItem(text = { Text("List Settings") }, leadingIcon = { Icon(Icons.Filled.Tune, null) }, onClick = { menu = false; settings = true })
                        if (!isShared) DropdownMenuItem(text = { Text("Share") }, leadingIcon = { Icon(Icons.Filled.PersonAdd, null) },
                            onClick = { menu = false; sharing = true })
                    }
                }
            }
        }
        val failed = failure
        when {
            failed != null -> Unavailable(Icons.Filled.Warning, "Something went wrong", failed)
            state.content == ListState.Content.GONE -> Unavailable(Icons.Filled.Delete, "Not There", "This list was deleted, or is no longer shared with you.")
            state.content == ListState.Content.LOCKED -> Unavailable(Icons.Filled.Lock, "Locked", "This list’s key isn’t on this phone. Add your encryption key in Settings.")
            state.content == ListState.Content.UNREADABLE -> Unavailable(Icons.Filled.Warning, "Can’t Open", "This file isn’t a list this version can open.")
            list == null -> if (state.live == ListState.Live.CONNECTING) Loading()
            else Unavailable(Icons.Filled.Warning, "No Connection", "This list isn’t on this phone yet. It opens when you’re back online.")
            else -> {
                Status(list, state)
                val show = { it: ListEntry -> details = it.id; session.tell(ListEvent.Focus(it.id)) }
                if (list.settings.type == ListKind.BOARD) Board(list, session, state, people, show, Modifier.weight(1f))
                else {
                    Rows(shown!!, session, state, people, accent, show, Modifier.weight(1f))
                    if (state.canEdit) AddField(accent, Modifier.fillMaxWidth().padding(8.dp)) { session.edit(ListEdit.Add(it)) }
                }
            }
        }
    }

    details?.let { itemId ->
        ListItemSheet(session, itemId, people) { details = null; session.tell(ListEvent.Focus(null)) }
    }
    if (settings) ListSettingsSheet(session) { settings = false }
    if (sharing) ShareDialog(item) { sharing = false }
    notice?.let { text ->
        AlertDialog(onDismissRequest = { session.notice.value = null }, text = { Text(text) },
            confirmButton = { TextButton(onClick = { session.notice.value = null }) { Text("OK") } })
    }
}

/** Whether it is saved, and who else is here. */
@Composable
private fun Status(list: NeutrinoList, state: ListState) {
    val text = when {
        !state.canEdit && state.live == ListState.Live.LIVE -> "View only"
        state.live == ListState.Live.LIVE -> if (state.saved == ListState.Saved.SAVED) "Saved" else "Saving…"
        state.saved == ListState.Saved.SAVED -> "Offline copy"
        else -> "Saved on this phone. It’s sent when you’re back online."
    }
    val names = state.peers.map { it.name }.distinct().sorted().joinToString(", ")
    Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
        list.settings.icon?.let { Text(it, Modifier.semantics { contentDescription = "" }) }
        Text(text, Modifier.weight(1f), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        if (names.isNotEmpty()) Fact(Icons.Filled.Person, names, "Also here: $names")
    }
}

// ── Rows ────────────────────────────────────────────────────────────────────────────────────────

@Composable
private fun Rows(shown: ListSession.Shown, session: ListSession, state: ListState, people: List<ListPerson>, accent: Color,
                 onShow: (ListEntry) -> Unit, modifier: Modifier) {
    val scroll = rememberLazyListState()
    val items by rememberUpdatedState(shown.visible)
    // The item being dragged, and how far from its own place.
    var dragged by remember { mutableStateOf<String?>(null) }
    var offset by remember { mutableFloatStateOf(0f) }

    fun drop() {
        val id = dragged ?: return
        val rows = scroll.layoutInfo.visibleItemsInfo
        val row = rows.firstOrNull { it.key == id }
        if (row != null) {
            val middle = row.offset + offset + row.size / 2
            val others = items.filter { it.id != id }
            val before = others.firstOrNull { o -> rows.firstOrNull { it.key == o.id }?.let { middle < it.offset + it.size / 2 } == true }
            // Past every row that is on the screen: after the last of those.
            val lastSeen = others.indexOfLast { o -> rows.any { it.key == o.id } }
            session.edit(ListEdit.Move(id, (before ?: others.getOrNull(lastSeen + 1))?.id))
        }
        dragged = null
        offset = 0f
    }
    fun move(index: Int, by: Int): Boolean {
        val others = items.toMutableList()
        val item = others.removeAt(index)
        val to = index + by
        if (to !in 0..others.size) return false
        session.edit(ListEdit.Move(item.id, others.getOrNull(to)?.id))
        return true
    }

    val compact = shown.list.settings.density == "compact"
    LazyColumn(modifier.fillMaxWidth(), scroll) {
        itemsIndexed(shown.visible, key = { _, it -> it.id }) { index, item ->
            Row(
                Modifier.fillMaxWidth().heightIn(min = if (compact) 40.dp else 52.dp)
                    .zIndex(if (dragged == item.id) 1f else 0f)
                    .graphicsLayer { if (dragged == item.id) { translationY = offset; shadowElevation = 8f } }
                    .background(MaterialTheme.colorScheme.background)
                    .padding(start = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                when (shown.list.settings.type) {
                    ListKind.BULLETED -> Text("•", Modifier.padding(horizontal = 12.dp).semantics { contentDescription = "" })
                    else -> {
                        if (shown.list.settings.type == ListKind.NUMBERED) Text("${index + 1}.", Modifier.padding(start = 8.dp), color = MaterialTheme.colorScheme.onSurfaceVariant)
                        IconButton(onClick = { session.edit(ListEdit.Complete(item.id, !item.isDone)) }, enabled = state.canEdit) {
                            Icon(if (item.isDone) Icons.Filled.CheckCircle else Icons.Outlined.Circle,
                                if (item.isDone) "Mark ${item.name} as not done" else "Mark ${item.name} as done", tint = accent)
                        }
                    }
                }
                ItemLabel(item, shown.list.settings.type != ListKind.BULLETED, people, state,
                    Modifier.weight(1f).clickable(onClickLabel = "Show details") { onShow(item) }.padding(vertical = if (compact) 4.dp else 10.dp)
                        .semantics {
                            if (state.canEdit) customActions = listOf(
                                CustomAccessibilityAction("Move up") { move(index, -1) },
                                CustomAccessibilityAction("Move down") { move(index, 1) },
                                CustomAccessibilityAction("Delete") { session.edit(ListEdit.Remove(item.id)); true },
                            )
                        })
                if (state.canEdit) Icon(Icons.Filled.DragHandle, null, tint = MaterialTheme.colorScheme.outline,
                    modifier = Modifier.padding(12.dp).pointerInput(item.id) {
                        detectDragGesturesAfterLongPress(
                            onDragStart = { dragged = item.id; offset = 0f },
                            onDragEnd = ::drop,
                            onDragCancel = { dragged = null; offset = 0f },
                        ) { change, by -> change.consume(); offset += by.y }
                    })
            }
        }
        val hidden = shown.list.items.size - shown.visible.size
        if (hidden > 0) item {
            Text("$hidden finished ${if (hidden == 1) "item is" else "items are"} hidden", Modifier.padding(16.dp),
                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ItemLabel(item: ListEntry, showsDone: Boolean, people: List<ListPerson>, state: ListState, modifier: Modifier) {
    val done = showsDone && item.isDone
    val muted = MaterialTheme.colorScheme.onSurfaceVariant
    Column(modifier) {
        Text(item.name.ifEmpty { "Untitled" }, color = if (done || item.name.isEmpty()) muted else Color.Unspecified,
            textDecoration = if (done) TextDecoration.LineThrough else null)
        item.description?.let { Text(it, style = MaterialTheme.typography.bodySmall, color = muted, maxLines = linesUnlessLarge(), overflow = TextOverflow.Ellipsis) }
        val peer = state.peers.firstOrNull { it.focus == item.id }
        if (item.due != null || item.owner != null || peer != null) FlowRow(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            item.due?.let { due ->
                val overdue = ListDue.isOverdue(item)
                val label = ListDue.label(due)
                Fact(Icons.Filled.CalendarToday, label, if (overdue) "Overdue, $label" else "Due $label", if (overdue) MaterialTheme.colorScheme.error else muted)
            }
            item.owner?.let { val name = it.nameIn(people); Fact(Icons.Filled.Person, name, "For $name") }
            peer?.let { Fact(Icons.Filled.Edit, "${it.name} is here", "${it.name} is here") }
        }
    }
}

@Composable
private fun Fact(icon: ImageVector, text: String, spoken: String, color: Color = MaterialTheme.colorScheme.onSurfaceVariant) {
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
        Icon(icon, null, Modifier.size(14.dp), tint = color)
        Text(text, Modifier.semantics { contentDescription = spoken }, style = MaterialTheme.typography.bodySmall, color = color, maxLines = linesUnlessLarge(), overflow = TextOverflow.Ellipsis)
    }
}

/** Adds what is typed and stays, for the next one. */
@Composable
private fun AddField(accent: Color, modifier: Modifier = Modifier, onAdd: (String) -> Unit) {
    var text by remember { mutableStateOf("") }
    val add = {
        text.trim().takeIf { it.isNotEmpty() }?.let(onAdd)
        text = ""
    }
    OutlinedTextField(text, { text = it }, modifier, singleLine = true, placeholder = { Text("Add an item") },
        keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Sentences, imeAction = ImeAction.Next),
        // Next, with an action of its own, keeps the keyboard up.
        keyboardActions = KeyboardActions(onNext = { add() }),
        trailingIcon = { IconButton(onClick = add, enabled = text.isNotBlank()) { Icon(Icons.Filled.Add, "Add", tint = if (text.isBlank()) MaterialTheme.colorScheme.outline else accent) } })
}

// ── Board ───────────────────────────────────────────────────────────────────────────────────────

@Composable
private fun Board(list: NeutrinoList, session: ListSession, state: ListState, people: List<ListPerson>, onShow: (ListEntry) -> Unit, modifier: Modifier) {
    Row(modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(12.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        list.settings.columns.forEach { column ->
            val cards = list.items.filter { list.columnOf(it) == column.id }
            Column(Modifier.width(280.dp).fillMaxHeight().clip(RoundedCornerShape(12.dp)).background(MaterialTheme.colorScheme.surfaceContainer).padding(10.dp)) {
                Text("${column.name}  ${cards.size}", Modifier.padding(bottom = 8.dp).semantics { heading() }, style = MaterialTheme.typography.titleSmall)
                LazyColumn(Modifier.weight(1f, fill = false), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(cards, key = { it.id }) { item -> Card(item, column.id, list, session, state, people) { onShow(item) } }
                }
                if (state.canEdit) AddField(ListColors.of(list.settings.color), Modifier.fillMaxWidth().padding(top = 8.dp)) { session.edit(ListEdit.Add(it, column.id)) }
            }
        }
    }
}

@Composable
private fun Card(item: ListEntry, column: String, list: NeutrinoList, session: ListSession, state: ListState, people: List<ListPerson>, onShow: () -> Unit) {
    var menu by remember { mutableStateOf(false) }
    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(8.dp)).background(MaterialTheme.colorScheme.surfaceContainerLowest).clickable(onClick = onShow).padding(start = 10.dp),
        verticalAlignment = Alignment.CenterVertically) {
        ItemLabel(item, true, people, state, Modifier.weight(1f).padding(vertical = 10.dp))
        if (state.canEdit) Box {
            IconButton(onClick = { menu = true }) { Icon(Icons.Filled.MoreVert, "More for ${item.name}") }
            DropdownMenu(menu, { menu = false }) {
                list.settings.columns.filter { it.id != column }.forEach { to ->
                    DropdownMenuItem(text = { Text("Move to ${to.name}") }, onClick = { menu = false; session.edit(ListEdit.Place(item.id, to.id)) })
                }
                DropdownMenuItem(text = { Text("Delete", color = MaterialTheme.colorScheme.error) }, onClick = { menu = false; session.edit(ListEdit.Remove(item.id)) })
            }
        }
    }
}

object ListColors {
    private val colors = mapOf(
        "gray" to Color(0xFF6B7280), "red" to Color(0xFFDC2626), "orange" to Color(0xFFEA580C), "amber" to Color(0xFFD97706),
        "green" to Color(0xFF16A34A), "teal" to Color(0xFF0D9488), "blue" to Color(0xFF2563EB), "indigo" to Color(0xFF6366F1),
        "purple" to Color(0xFF9333EA), "pink" to Color(0xFFDB2777),
    )
    fun of(name: String?): Color = colors[name] ?: colors.getValue("blue")
}
