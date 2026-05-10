import type { ReactNode } from 'react'
import { Card, CardContent } from '@/shared-components/ui/card'
import { cn } from '@/utils'

interface MobileCardListProps {
  children: ReactNode
  className?: string
}

export function MobileCardList({ children, className }: MobileCardListProps) {
  return <div className={cn('flex flex-col gap-2', className)}>{children}</div>
}

interface MobileCardProps {
  children: ReactNode
  onClick?: () => void
  className?: string
  selected?: boolean
}

export function MobileCard({
  children,
  onClick,
  className,
  selected = false,
}: MobileCardProps) {
  return (
    <Card
      className={cn(
        'gap-0 py-0 transition-all duration-200',
        onClick && 'cursor-pointer active:scale-[0.98]',
        selected && 'ring-primary ring-2 ring-offset-2',
        className
      )}
      onClick={onClick}
    >
      <CardContent className='p-2'>{children}</CardContent>
    </Card>
  )
}

interface MobileCardFieldProps {
  label: string
  value: ReactNode
  className?: string
}

export function MobileCardField({
  label,
  value,
  className,
}: MobileCardFieldProps) {
  return (
    <div className={cn('flex items-center justify-between gap-2', className)}>
      <span className='text-muted-foreground shrink-0 text-sm font-medium'>
        {label}:
      </span>
      <div className='min-w-0 text-sm'>{value}</div>
    </div>
  )
}

interface MobileCardHeaderProps {
  children: ReactNode
  className?: string
}

export function MobileCardHeader({
  children,
  className,
}: MobileCardHeaderProps) {
  return <div className={className}>{children}</div>
}

interface MobileCardActionsProps {
  children: ReactNode
  className?: string
}

export function MobileCardActions({
  children,
  className,
}: MobileCardActionsProps) {
  return (
    <div className={cn('mt-1 flex items-center justify-end gap-2', className)}>
      {children}
    </div>
  )
}

interface MobileCardDividerProps {
  className?: string
}

export function MobileCardDivider({ className }: MobileCardDividerProps) {
  return <div className={cn('bg-border my-1.5 h-px', className)} />
}
