import { format, isToday, isTomorrow, isYesterday, parseISO } from 'date-fns'
import i18next from 'i18next'
import { getDateLocale } from './locale'

function toDate(date: Date | string): Date {
  return typeof date === 'string' ? parseISO(date) : date
}

/** Formats a date with a custom format string. Defaults to "MMM dd, yyyy". */
export function formatDate(
  date: Date | string,
  formatStr = 'MMM dd, yyyy'
): string {
  return format(toDate(date), formatStr, { locale: getDateLocale() })
}

/**
 * Formats a date as a human-friendly label without time.
 * Returns "Today", "Tomorrow", or "Yesterday" for nearby dates,
 * "MMM d" for dates within the current year, and "MMM d, yyyy" otherwise.
 */
export function formatSmartDate(date: Date | string): string {
  const dateObj = toDate(date)

  if (isToday(dateObj)) return i18next.t('today', 'Today')
  if (isTomorrow(dateObj)) return i18next.t('tomorrow', 'Tomorrow')
  if (isYesterday(dateObj)) return i18next.t('yesterday', 'Yesterday')

  const formatStr =
    dateObj.getFullYear() === new Date().getFullYear() ? 'MMM d' : 'MMM d, yyyy'

  return format(dateObj, formatStr, { locale: getDateLocale() })
}

/** Combines a calendar date with an `HH:mm` time string into a single Date. */
export function combineDateAndTime(date: Date, time: string): Date {
  const [hours, minutes] = time.split(':').map(Number)
  const out = new Date(date)
  out.setHours(hours, minutes, 0, 0)
  return out
}

/**
 * Formats a date-time range. Uses "MMM d, HH:mm" for the start, then either
 * "HH:mm" if the range stays on the same day or "MMM d, HH:mm" if it spans days.
 * When `end` is null, returns the start formatted alone.
 */
export function formatTimeRange(start: Date, end: Date | null): string {
  const locale = getDateLocale()
  const startLabel = format(start, 'MMM d, HH:mm', { locale })
  if (!end) return startLabel
  const sameDay =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate()
  const endFormat = sameDay ? 'HH:mm' : 'MMM d, HH:mm'
  return `${startLabel} → ${format(end, endFormat, { locale })}`
}
