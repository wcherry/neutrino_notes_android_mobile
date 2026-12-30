package com.neutrino.notes.ui.lists

import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Circle
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.DatePicker
import androidx.compose.material3.DatePickerDialog
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TimePicker
import androidx.compose.material3.rememberDatePickerState
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.material3.rememberTimePickerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.unit.dp
import com.neutrino.notes.core.lists.ListDue
import com.neutrino.notes.core.lists.ListEdit
import com.neutrino.notes.core.lists.ListEntry
import com.neutrino.notes.core.lists.ListKind
import com.neutrino.notes.core.lists.ListPerson
import com.neutrino.notes.core.lists.ListPlacement
import com.neutrino.notes.core.lists.ListSession
import com.neutrino.notes.core.lists.NeutrinoList
import com.neutrino.notes.ui.ActionRow
import com.neutrino.notes.ui.ChoiceRow
import com.neutrino.notes.ui.FormRow
import com.neutrino.notes.ui.FormSection
import com.neutrino.notes.ui.SwitchRow
import com.neutrino.notes.ui.ValueRow
import com.neutrino.notes.ui.formatDateTime
import com.neutrino.shared.android.ui.TextInputDialog
import kotlinx.coroutines.delay
import java.text.BreakIterator
import java.time.Instant
import java.time.LocalDate
import java.time.LocalTime
import java.time.ZoneId
import java.time.ZoneOffset

/** Everything about one item. Changes go to the list as they are made, like everything else in it. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ListItemSheet(session: ListSession, id: String, people: List<ListPerson>, onDismiss: () -> Unit) {
    val shown by session.shown.collectAsState()
    val state by session.state.collectAsState()
    val item = shown?.list?.items?.firstOrNull { it.id == id }
    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)) {
        Column(Modifier.verticalScroll(rememberScrollState()).navigationBarsPadding()) {
            if (item == null) Text("This item was deleted.", Modifier.padding(24.dp))
            else ItemForm(session, item, shown!!.list, state.canEdit, people, onDismiss)
        }
    }
}

@Composable
private fun ItemForm(session: ListSession, item: ListEntry, list: NeutrinoList, canEdit: Boolean, people: List<ListPerson>, onDismiss: () -> Unit) {
    val id = item.id
    fun set(field: String, value: String?) = session.edit(ListEdit.Update(id, mapOf(field to value)))

    Column(Modifier.padding(horizontal = 16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        SharedField("Name", item.name, canEdit) { set("name", it) }
        SharedField("Notes", item.description.orEmpty(), canEdit, minLines = 3) { set("description", it.ifEmpty { null }) }
    }
    if (list.settings.type != ListKind.BULLETED) FormSection {
        SwitchRow("Done", item.isDone, canEdit) { session.edit(ListEdit.Complete(id, it)) }
        item.completedAt?.let(ListDue::date)?.let { ValueRow("Finished", formatDateTime(it.toInstant())) }
        item.completedBy?.let { ValueRow("By", it.nameIn(people)) }
    }
    FormSection { DueRows(item, canEdit) { set("due", it) } }
    FormSection {
        OwnerRow(item, canEdit, people) { session.edit(ListEdit.Owner(id, it)) }
        if (list.settings.type == ListKind.BOARD && canEdit) {
            ChoiceRow("Column", list.columnOf(item), list.settings.columns.map { it.id }, { c -> list.settings.columns.firstOrNull { it.id == c }?.name.orEmpty() }) {
                if (it != null) session.edit(ListEdit.Place(id, it))
            }
        }
    }
    if (canEdit) FormSection {
        ActionRow("Delete Item", Icons.Filled.Delete, MaterialTheme.colorScheme.error) { session.edit(ListEdit.Remove(id)); onDismiss() }
    }
}

/**
 * A text of the list. What is typed goes out after a pause, so that others don't get every letter;
 * someone else's change comes in unless this one is being typed in.
 */
@Composable
private fun SharedField(label: String, value: String, enabled: Boolean, minLines: Int = 1, onChange: (String) -> Unit) {
    var text by remember { mutableStateOf(value) }
    /** What was last taken from the list or given to it. */
    var known by remember { mutableStateOf(value) }
    LaunchedEffect(value) {
        if (text == known) text = value
        known = value
    }
    val commit by rememberUpdatedState {
        if (text != known) {
            known = text
            onChange(text)
        }
    }
    LaunchedEffect(text) {
        delay(600)
        commit()
    }
    DisposableEffect(Unit) { onDispose { commit() } }
    OutlinedTextField(text, { text = it }, Modifier.fillMaxWidth(), readOnly = !enabled, label = { Text(label) }, minLines = minLines,
        keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Sentences))
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun DueRows(item: ListEntry, canEdit: Boolean, onChange: (String?) -> Unit) {
    val date = item.due?.let(ListDue::date)
    val hasTime = ListDue.hasTime(item.due)
    var pickingDay by remember { mutableStateOf(false) }
    var pickingTime by remember { mutableStateOf(false) }
    fun set(day: LocalDate, time: LocalTime?) = onChange(if (time == null) ListDue.text(day) else ListDue.text(day.atTime(time).atZone(ZoneId.systemDefault())))

    SwitchRow("Due Date", date != null, canEdit) { onChange(if (it) ListDue.text(LocalDate.now()) else null) }
    if (date == null) return
    ValueRow("Date", ListDue.label(ListDue.text(date.toLocalDate())), onClick = if (canEdit) ({ pickingDay = true }) else null)
    SwitchRow("Time", hasTime, canEdit) { set(date.toLocalDate(), if (it) LocalTime.of(9, 0) else null) }
    if (hasTime) ValueRow("At", java.time.format.DateTimeFormatter.ofLocalizedTime(java.time.format.FormatStyle.SHORT).format(date),
        onClick = if (canEdit) ({ pickingTime = true }) else null)

    if (pickingDay) {
        // The picker counts in UTC days.
        val picker = rememberDatePickerState(date.toLocalDate().atStartOfDay(ZoneOffset.UTC).toInstant().toEpochMilli())
        DatePickerDialog(onDismissRequest = { pickingDay = false }, dismissButton = { TextButton(onClick = { pickingDay = false }) { Text("Cancel") } },
            confirmButton = {
                TextButton(onClick = {
                    pickingDay = false
                    picker.selectedDateMillis?.let { set(Instant.ofEpochMilli(it).atZone(ZoneOffset.UTC).toLocalDate(), if (hasTime) date.toLocalTime() else null) }
                }) { Text("OK") }
            }) { DatePicker(picker) }
    }
    if (pickingTime) {
        val picker = rememberTimePickerState(date.hour, date.minute)
        AlertDialog(onDismissRequest = { pickingTime = false }, text = { TimePicker(picker) }, dismissButton = { TextButton(onClick = { pickingTime = false }) { Text("Cancel") } },
            confirmButton = { TextButton(onClick = { pickingTime = false; set(date.toLocalDate(), LocalTime.of(picker.hour, picker.minute)) }) { Text("OK") } })
    }
}

@Composable
private fun OwnerRow(item: ListEntry, canEdit: Boolean, people: List<ListPerson>, onChange: (ListPerson?) -> Unit) {
    var menu by remember { mutableStateOf(false) }
    var naming by remember { mutableStateOf(false) }
    Box {
        ValueRow("For", item.owner?.nameIn(people) ?: "Nobody", onClick = if (canEdit) ({ menu = true }) else null)
        DropdownMenu(menu, { menu = false }) {
            DropdownMenuItem(text = { Text("Nobody") }, onClick = { menu = false; onChange(null) })
            people.forEach { p -> DropdownMenuItem(text = { Text(p.name.orEmpty()) }, onClick = { menu = false; onChange(p) }) }
            DropdownMenuItem(text = { Text("Someone Else…") }, onClick = { menu = false; naming = true })
        }
    }
    if (naming) TextInputDialog("Who Is It For?", "", "Name", "OK", onDismiss = { naming = false }) { naming = false; onChange(ListPerson(name = it)) }
}

/** How the whole list looks, for everyone in it. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ListSettingsSheet(session: ListSession, onDismiss: () -> Unit) {
    val shown by session.shown.collectAsState()
    val settings = shown?.list?.settings ?: return
    fun set(key: String, value: String?) = session.edit(ListEdit.Settings(mapOf(key to value)))
    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)) {
        Column(Modifier.verticalScroll(rememberScrollState()).navigationBarsPadding()) {
            FormSection("List Settings") {
                ChoiceRow("Type", settings.type, ListKind.entries, { it.title }) { set("type", it.wire) }
                if (settings.type != ListKind.BULLETED && settings.type != ListKind.BOARD) {
                    ChoiceRow("Finished Items", settings.completed, ListPlacement.entries, { it.title }) { set("completed", it.wire) }
                }
                ChoiceRow("Spacing", settings.density, listOf("comfortable", "compact"), { it.replaceFirstChar(Char::uppercase) }) { set("density", it) }
                FormRow {
                    Text("Emoji", Modifier.weight(1f))
                    var icon by remember { mutableStateOf(settings.icon.orEmpty()) }
                    OutlinedTextField(icon, {
                        // One, the last typed.
                        icon = lastCharacter(it)
                        if (icon != settings.icon.orEmpty()) set("icon", icon.ifEmpty { null })
                    }, Modifier.width(80.dp).semantics { contentDescription = "Emoji" }, singleLine = true)
                }
                Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 8.dp)) {
                    NeutrinoList.COLORS.forEach { name ->
                        IconButton(onClick = { set("color", name) }, Modifier.semantics { selected = settings.color == name }) {
                            Icon(if (settings.color == name) Icons.Filled.CheckCircle else Icons.Filled.Circle, name.replaceFirstChar(Char::uppercase),
                                Modifier.size(30.dp), tint = ListColors.of(name))
                        }
                    }
                }
            }
        }
    }
}

/** The last whole character of `text`: an emoji can be several code points. */
private fun lastCharacter(text: String): String {
    if (text.isEmpty()) return ""
    val characters = BreakIterator.getCharacterInstance().apply { setText(text) }
    val end = characters.last()
    return text.substring(characters.previous(), end)
}
