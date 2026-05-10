import { type SVGProps } from 'react'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'

export function IconOracle({ className, ...props }: SVGProps<SVGSVGElement>) {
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
      <title>{t('oracleErp', 'Oracle ERP')}</title>
      <path
        d='M8 6.5A5.5 5.5 0 002.5 12 5.5 5.5 0 008 17.5h8a5.5 5.5 0 005.5-5.5A5.5 5.5 0 0016 6.5H8zm0 2h8a3.5 3.5 0 013.5 3.5 3.5 3.5 0 01-3.5 3.5H8A3.5 3.5 0 014.5 12 3.5 3.5 0 018 8.5z'
        fill='#F80000'
      />
    </svg>
  )
}
