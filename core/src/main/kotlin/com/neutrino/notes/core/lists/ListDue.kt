package com.neutrino.notes.core.lists

import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.ZonedDateTime
import java.time.format.DateTimeFormatter
import java.time.format.FormatStyle
import java.time.temporal.ChronoUnit
import java.util.Locale

/**
 * Due dates as the web stores and shows them: a day has no time zone and never shifts, and a moment
 * is shown in this phone's time.
 */
object ListDue {
    fun hasTime(due: String?) = (due?.length ?: 0) > 10

    fun date(due: String, zone: ZoneId = ZoneId.systemDefault()): ZonedDateTime? = runCatching {
        if (hasTime(due)) Instant.parse(due).atZone(zone) else LocalDate.parse(due).atStartOfDay(zone)
    }.getOrNull()

    fun text(day: LocalDate): String = day.toString()
    /** As JavaScript writes one. */
    fun text(moment: ZonedDateTime): String = MOMENT.format(moment.withZoneSameInstant(ZoneId.of("UTC")))

    fun label(due: String, now: ZonedDateTime = ZonedDateTime.now(), locale: Locale = Locale.getDefault()): String {
        val date = date(due, now.zone) ?: return due
        val label = when (ChronoUnit.DAYS.between(now.toLocalDate(), date.toLocalDate())) {
            0L -> "Today"
            1L -> "Tomorrow"
            -1L -> "Yesterday"
            else -> if (date.year == now.year) DateTimeFormatter.ofPattern("d MMM", locale).format(date)
            else DateTimeFormatter.ofLocalizedDate(FormatStyle.MEDIUM).withLocale(locale).format(date)
        }
        return if (hasTime(due)) "$label ${DateTimeFormatter.ofLocalizedTime(FormatStyle.SHORT).withLocale(locale).format(date)}" else label
    }

    fun isOverdue(item: ListEntry, now: ZonedDateTime = ZonedDateTime.now()): Boolean {
        if (item.isDone) return false
        val date = item.due?.let { date(it, now.zone) } ?: return false
        return date.toLocalDate() < now.toLocalDate()
    }

    private val MOMENT = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", Locale.ROOT)
}
