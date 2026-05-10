import { Skeleton } from '@/shared-components/ui/skeleton'

export function ModalSkeleton() {
  return (
    <div className='space-y-6 p-4 sm:p-6'>
      <div className='space-y-4'>
        <Skeleton className='h-8 w-3/4' />
        <Skeleton className='h-24 w-full' />
      </div>
      <div className='grid grid-cols-2 gap-4'>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className='space-y-1'>
            <Skeleton className='h-4 w-16' />
            <Skeleton className='h-9 w-full' />
          </div>
        ))}
      </div>
    </div>
  )
}
