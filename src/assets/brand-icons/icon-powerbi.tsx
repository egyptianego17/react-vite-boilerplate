import { type SVGProps } from 'react'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'

export function IconPowerBi({ className, ...props }: SVGProps<SVGSVGElement>) {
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
      <title>{t('powerBI', 'Power BI')}</title>
      <rect x='5' y='3' width='4.5' height='18' rx='1.25' fill='#F2C811' />
      <rect x='10' y='8' width='4.5' height='13' rx='1.25' fill='#E8A40A' />
      <rect x='15' y='12' width='4.5' height='9' rx='1.25' fill='#D69500' />
    </svg>
  )
}
