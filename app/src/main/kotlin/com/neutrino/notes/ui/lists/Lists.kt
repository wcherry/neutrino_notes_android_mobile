package com.neutrino.notes.ui.lists

import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Checklist
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.People
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.neutrino.notes.Route
import com.neutrino.notes.core.lists.ListStore
import com.neutrino.notes.graph
import com.neutrino.notes.ui.Unavailable
import com.neutrino.notes.ui.relativeTime
import com.neutrino.shared.android.ui.ConfirmDialog
import com.neutrino.shared.android.ui.TextInputDialog
import com.neutrino.shared.android.ui.linesUnlessLarge
import java.time.Instant
import kotlinx.coroutines.launch

/** The Lists section of the Notes tab: every list, the last changed first. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ListsPane() {
    val graph = LocalContext.current.graph
    val scope = rememberCoroutineScope()
    val entries by graph.lists.store.entries.collectAsState()
    val loading by graph.lists.isLoading.collectAsState()
    val error by graph.lists.error.collectAsState()
    var refreshing by remember { mutableStateOf(false) }
    var creating by remember { mutableStateOf(false) }
    var renaming by remember { mutableStateOf<ListStore.Entry?>(null) }
    var trashing by remember { mutableStateOf<ListStore.Entry?>(null) }
    LaunchedEffect(Unit) { graph.lists.refresh() }

    Box(Modifier.fillMaxSize()) {
        PullToRefreshBox(refreshing, { scope.launch { refreshing = true; graph.lists.refresh(); refreshing = false } }) {
            if (entries.isEmpty() && !loading) {
                Unavailable(Icons.Filled.Checklist, "No Lists", "Make one for shopping, packing or anything else, and share it.")
            }
            LazyColumn(Modifier.fillMaxSize()) {
                items(entries.sortedByDescending { it.modifiedAt }, key = { it.id }) { entry ->
                    ListRow(entry, onOpen = { graph.router.push(Route.OpenList(entry.id)) }, onRename = { renaming = entry }, onTrash = { trashing = entry })
                }
            }
        }
        if (loading && entries.isEmpty()) CircularProgressIndicator(Modifier.align(Alignment.Center))
        FloatingActionButton(onClick = { creating = true }, Modifier.align(Alignment.BottomEnd).padding(16.dp)) { Icon(Icons.Filled.Add, "New List") }
    }

    if (creating) TextInputDialog("New List", "", "Name", "Create", onDismiss = { creating = false }) { name ->
        creating = false
        scope.launch { graph.lists.create(name)?.let { graph.router.push(Route.OpenList(it.id)) } }
    }
    renaming?.let { entry ->
        TextInputDialog("Rename List", entry.name, "Name", "Save", onDismiss = { renaming = null }) {
            renaming = null
            graph.scope.launch { graph.lists.rename(entry.id, it) }
        }
    }
    trashing?.let { entry ->
        ConfirmDialog("Move to Trash?", "“${entry.name}” goes to the Trash. You can restore it in Neutrino Drive.", "Move to Trash", destructive = true,
            onDismiss = { trashing = null }) { graph.scope.launch { graph.lists.trash(entry.id) } }
    }
    error?.let { message ->
        AlertDialog(onDismissRequest = { graph.lists.error.value = null }, title = { Text("Lists") }, text = { Text(message) },
            confirmButton = { TextButton(onClick = { graph.lists.error.value = null }) { Text("OK") } })
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun ListRow(entry: ListStore.Entry, onOpen: () -> Unit, onRename: () -> Unit, onTrash: () -> Unit) {
    var menu by remember { mutableStateOf(false) }
    Box {
        Row(
            Modifier.fillMaxWidth()
                .combinedClickable(onClick = onOpen, onLongClickLabel = "More", onLongClick = { if (!entry.isShared) menu = true })
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Icon(if (entry.isShared) Icons.Filled.People else Icons.Filled.Checklist, if (entry.isShared) "Shared with you" else null,
                tint = MaterialTheme.colorScheme.primary)
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(entry.name, maxLines = linesUnlessLarge(), overflow = TextOverflow.Ellipsis)
                Text(if (entry.isWaiting) "Waiting to be sent" else relativeTime(Instant.ofEpochMilli(entry.modifiedAt)),
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
        DropdownMenu(menu, { menu = false }) {
            DropdownMenuItem(text = { Text("Rename") }, leadingIcon = { Icon(Icons.Filled.Edit, null) }, onClick = { menu = false; onRename() })
            DropdownMenuItem(text = { Text("Move to Trash", color = MaterialTheme.colorScheme.error) }, leadingIcon = { Icon(Icons.Filled.Delete, null) },
                onClick = { menu = false; onTrash() })
        }
    }
}
