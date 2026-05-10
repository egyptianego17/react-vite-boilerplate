import { Separator } from '@/shared-components/ui/separator'
import { SidebarTrigger } from '@/shared-components/ui/sidebar'
import { cn } from '@/utils'

type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  fixed?: boolean
  ref?: React.Ref<HTMLElement>
}

export function Header({ className, fixed, children, ...props }: HeaderProps) {
  return (
    <header
      className={cn(
        'bg-background/80 z-50 h-16 border-b backdrop-blur-md',
        fixed && 'header-fixed peer/header sticky top-0 w-[inherit]',
        className
      )}
      {...props}
    >
      <div className='relative flex h-full items-center gap-3 p-4 sm:gap-4'>
        <SidebarTrigger variant='outline' />
        <Separator orientation='vertical' className='h-6' />
        {children}
      </div>
    </header>
  )
}
