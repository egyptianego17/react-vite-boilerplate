import { cn } from '@/utils'

export interface DetailFieldProps {
  label: string
  icon?: React.ElementType
  children: React.ReactNode
  className?: string
}

export function DetailField({
  label,
  icon: Icon,
  children,
  className,
}: DetailFieldProps) {
  return (
    <div className={cn('space-y-1', className)}>
      <div className='text-muted-foreground flex items-center gap-2 text-sm'>
        {Icon && <Icon className='h-4 w-4' />}
        <span>{label}</span>
      </div>
      <div className='text-sm'>{children}</div>
    </div>
  )
}
