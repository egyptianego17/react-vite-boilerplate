import { useEffect } from 'react'
import i18n from '@/i18n'
import { I18nextProvider } from 'react-i18next'
import { useDirection } from './DirectionProvider'
import { useFont } from './FontProvider'

const RTL_LANGUAGES = ['ar']
const ARABIC_FONT_CLASS = 'font-cairo'

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const { setDir } = useDirection()
  const { font } = useFont()

  useEffect(() => {
    const handleLanguageChanged = (lng: string) => {
      const isArabic = RTL_LANGUAGES.includes(lng)
      setDir(isArabic ? 'rtl' : 'ltr')

      const root = document.documentElement
      if (isArabic) {
        root.classList.forEach((cls) => {
          if (cls.startsWith('font-')) root.classList.remove(cls)
        })
        root.classList.add(ARABIC_FONT_CLASS)
      } else {
        root.classList.remove(ARABIC_FONT_CLASS)
        root.classList.add(`font-${font}`)
      }
    }

    i18n.on('languageChanged', handleLanguageChanged)
    return () => {
      i18n.off('languageChanged', handleLanguageChanged)
    }
  }, [setDir, font])

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
