import { type SVGProps } from 'react'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'

export function IconTrello({ className, ...props }: SVGProps<SVGSVGElement>) {
  const { t } = useTranslation()
  return (
    <svg
      role='img'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      className={cn(className)}
      {...props}
    >
      <title>{t('trello', 'Trello')}</title>
      <path
        d='M21 2H3c-.55 0-1 .45-1 1v18c0 .55.45 1 1 1h18c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1zM10.5 17.5c0 .55-.45 1-1 1h-3c-.55 0-1-.45-1-1v-11c0-.55.45-1 1-1h3c.55 0 1 .45 1 1v11zm8-4c0 .55-.45 1-1 1h-3c-.55 0-1-.45-1-1v-7c0-.55.45-1 1-1h3c.55 0 1 .45 1 1v7z'
        fill='#0079BF'
      />
    </svg>
  )
}
