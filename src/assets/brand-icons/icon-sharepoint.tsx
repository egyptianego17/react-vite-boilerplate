import { type SVGProps } from 'react'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'

export function IconSharepoint({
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
      <title>{t('sharepoint', 'SharePoint')}</title>
      <circle cx='10' cy='8' r='6' fill='#038387' />
      <circle cx='16.5' cy='14' r='4.5' fill='#1A9BA1' />
      <circle cx='9' cy='18.5' r='3.5' fill='#37C6D0' />
      <rect x='1' y='7' width='10' height='10' rx='1.5' fill='#036C70' />
      <path
        d='M4 11.5c0-.83.67-1.5 1.5-1.5h1c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5H6v2H5v-3.5h1.5a.5.5 0 000-1H5.5a.5.5 0 00-.5.5H4z'
        fill='white'
      />
    </svg>
  )
}
