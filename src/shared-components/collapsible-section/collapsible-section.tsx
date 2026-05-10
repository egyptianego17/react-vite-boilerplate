import { useState } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/shared-components/ui/collapsible'
import { ChevronDown, ChevronRight } from 'lucide-react'

export interface CollapsibleSectionProps {
  title: string
  icon?: React.ElementType
  defaultOpen?: boolean
  children: React.ReactNode
  badge?: React.ReactNode
}

export function CollapsibleSection({
  title,
  icon: Icon,
  defaultOpen = true,
  children,
  badge,
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className='hover:bg-muted/50 -mx-2 flex w-full items-center gap-2 rounded px-2 py-2 transition-colors'>
        {isOpen ? (
          <ChevronDown className='text-muted-foreground h-4 w-4' />
        ) : (
          <ChevronRight className='text-muted-foreground h-4 w-4' />
        )}
        {Icon && <Icon className='text-muted-foreground h-4 w-4' />}
        <span className='text-sm font-medium'>{title}</span>
        {badge}
      </CollapsibleTrigger>
      <CollapsibleContent className='pt-2'>{children}</CollapsibleContent>
    </Collapsible>
  )
}
