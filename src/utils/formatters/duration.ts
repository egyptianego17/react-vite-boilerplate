import { differenceInMinutes } from 'date-fns'
import i18next from 'i18next'

export function formatDurationFromMinutes(minutes: number): string {
  const safe = Math.max(0, minutes)
  const hours = Math.floor(safe / 60)
  const remaining = safe % 60
  const hoursLabel = i18next.t('shortHours', 'h')
  const minutesLabel = i18next.t('shortMinutes', 'm')
  if (hours > 0) {
    return `${hours}${hoursLabel} ${remaining}${minutesLabel}`
  }
  return `${safe}${minutesLabel}`
}

export function formatDuration(start: Date, end: Date | null): string {
  const target = end ?? new Date()
  return formatDurationFromMinutes(differenceInMinutes(target, start))
}
