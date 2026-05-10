import { Card, CardContent } from '@/shared-components/ui/card'
import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: React.ReactNode
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <Card className='border-dashed'>
      <CardContent className='flex flex-col items-center justify-center py-16'>
        <div className='bg-muted/20 border-muted flex size-20 items-center justify-center rounded-full border-2'>
          <Icon className='text-muted-foreground size-10' />
        </div>
        <div className='mt-6 space-y-3 text-center'>
          <h3 className='text-2xl font-semibold'>{title}</h3>
          <p className='text-muted-foreground max-w-sm text-sm'>
            {description}
          </p>
          {action && <div className='pt-2'>{action}</div>}
        </div>
      </CardContent>
    </Card>
  )
}
