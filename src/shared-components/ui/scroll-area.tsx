import * as React from 'react'
import { cn } from '@/utils'

interface ScrollAreaProps extends React.ComponentProps<'div'> {
  orientation?: 'vertical' | 'horizontal'
}

function ScrollArea({
  className,
  children,
  orientation = 'vertical',
  ...props
}: ScrollAreaProps) {
  return (
    <div
      data-slot='scroll-area'
      className={cn(
        '[&::-webkit-scrollbar-thumb]:bg-border relative [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent',
        orientation === 'horizontal'
          ? 'overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-auto'
          : 'overflow-y-auto',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export { ScrollArea }
