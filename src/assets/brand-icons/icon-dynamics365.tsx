import { type SVGProps } from 'react'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'

export function IconDynamics365({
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
      <title>{t('microsoftDynamics365', 'Microsoft Dynamics 365')}</title>
      <path d='M4 3v18l8-4V7z' fill='#002050' />
      <path d='M12 7l8-4v14l-8 4z' fill='#0027A4' />
      <path d='M12 7v14l-8 4V3z' fill='#1A3E8A' opacity='0.6' />
    </svg>
  )
}
