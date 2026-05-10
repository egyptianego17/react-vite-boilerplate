import { useTranslation } from 'react-i18next'
import { Badge } from '@/shared-components/ui/badge'
import { cn } from '@/utils'

interface ConfirmationStatusBadgeProps {
  confirmedById: string | null
  className?: string
}

export function ConfirmationStatusBadge({
  confirmedById,
  className,
}: ConfirmationStatusBadgeProps) {
  const { t } = useTranslation()
  const isConfirmed = confirmedById !== null
  const label = isConfirmed
    ? t('confirmed', 'Confirmed')
    : t('pending', 'Pending')

  return (
    <Badge
      variant='outline'
      className={cn(
        'border-0 font-medium',
        isConfirmed
          ? 'bg-success/15 text-success'
          : 'bg-warning/15 text-warning',
        className
      )}
      aria-label={label}
    >
      {label}
    </Badge>
  )
}
