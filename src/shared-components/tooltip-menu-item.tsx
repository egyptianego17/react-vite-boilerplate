import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { DropdownMenuItem } from './ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'

interface TooltipMenuItemProps {
  disabled: boolean
  tooltip: string
  onClick: () => void
  icon: LucideIcon
  children: ReactNode
  className?: string
}

export function TooltipMenuItem({
  disabled,
  tooltip,
  onClick,
  icon: Icon,
  children,
  className,
}: TooltipMenuItemProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div>
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation()
              if (!disabled) onClick()
            }}
            disabled={disabled}
            className={className}
          >
            <Icon className='mr-2 h-4 w-4' />
            {children}
          </DropdownMenuItem>
        </div>
      </TooltipTrigger>
      {disabled && tooltip && (
        <TooltipContent>
          <p>{tooltip}</p>
        </TooltipContent>
      )}
    </Tooltip>
  )
}
