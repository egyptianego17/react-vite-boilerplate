import type { Locale } from 'date-fns'
import { ar } from 'date-fns/locale/ar'
import { enUS } from 'date-fns/locale/en-US'
import { fr } from 'date-fns/locale/fr'
import i18next from 'i18next'

const localeMap: Record<string, Locale> = {
  en: enUS,
  fr: fr,
  ar: ar,
}

export function getDateLocale(): Locale {
  return localeMap[i18next.language] ?? enUS
}
