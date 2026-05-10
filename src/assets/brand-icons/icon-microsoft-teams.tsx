import { type SVGProps } from 'react'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'

export function IconMicrosoftTeams({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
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
      <title>{t('microsoftTeams', 'Microsoft Teams')}</title>
      <path
        d='M20.625 8.5h-3.75c-.207 0-.375.168-.375.375v5.375a3.25 3.25 0 006.5 0v-2.75A3 3 0 0020.625 8.5z'
        fill='#5059C9'
      />
      <circle cx='19.5' cy='5.5' r='2' fill='#5059C9' />
      <circle cx='13' cy='4' r='3' fill='#7B83EB' />
      <path
        d='M16.5 8.5h-9A1.5 1.5 0 006 10v6.5a5.25 5.25 0 0010.5 0V10a1.5 1.5 0 00-1.5-1.5z'
        fill='#7B83EB'
      />
      <path
        d='M1.5 9h9a1 1 0 011 1v8a1 1 0 01-1 1h-9a1 1 0 01-1-1v-8a1 1 0 011-1z'
        fill='#4B53BC'
      />
      <path d='M8 12.5H7V12h-1v.5H5v1h1V16h1v-2.5h1z' fill='white' />
    </svg>
  )
}
