import type { ComponentType } from 'react'
import { CheckIcon } from '@radix-ui/react-icons'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/shared-components/ui/badge'
import { Button } from '@/shared-components/ui/button'
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/shared-components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared-components/ui/popover'
import { Separator } from '@/shared-components/ui/separator'
import { cn } from '@/utils'

interface FilterItem {
  id: string
  name: string
}

interface MultiCheckboxFilterProps<T extends FilterItem> {
  items: T[]
  selectedIds: string[]
  onSelectedIdsChange: (ids: string[]) => void
  icon: ComponentType<{ className?: string }>
  label: string
  align?: 'start' | 'end'
}

export function MultiCheckboxFilter<T extends FilterItem>({
  items,
  selectedIds,
  onSelectedIdsChange,
  icon: Icon,
  label,
  align = 'start',
}: MultiCheckboxFilterProps<T>) {
  const { t } = useTranslation()
  const selectedSet = new Set(selectedIds)
  const activeCount = selectedIds.length
  const allSelected = activeCount === 0

  const handleToggle = (id: string) => {
    const next = new Set(selectedSet)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    onSelectedIdsChange(Array.from(next))
  }

  const handleSelectAll = () => {
    if (!allSelected) onSelectedIdsChange([])
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline' size='sm' className='h-8 border-dashed'>
          <Icon className='size-4' />
          {label}
          {activeCount > 0 && (
            <>
              <Separator orientation='vertical' className='mx-2 h-4' />
              <Badge
                variant='secondary'
                className='rounded-sm px-1 font-normal lg:hidden'
              >
                {activeCount}
              </Badge>
              <div className='hidden space-x-1 lg:flex'>
                {activeCount > 2 ? (
                  <Badge
                    variant='secondary'
                    className='rounded-sm px-1 font-normal'
                  >
                    {t('sizeSelected', '{{size}} selected', {
                      size: activeCount,
                    })}
                  </Badge>
                ) : (
                  items
                    .filter((item) => selectedSet.has(item.id))
                    .map((item) => (
                      <Badge
                        key={item.id}
                        variant='secondary'
                        className='rounded-sm px-1 font-normal'
                      >
                        {item.name}
                      </Badge>
                    ))
                )}
              </div>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-[220px] p-0' align={align}>
        <Command>
          <CommandList>
            <CommandGroup>
              <CommandItem onSelect={handleSelectAll}>
                <SelectionCheckbox selected={allSelected} />
                <span className='font-medium'>
                  {t('selectAll', 'Select All')}
                </span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  key={item.id}
                  onSelect={() => handleToggle(item.id)}
                >
                  <SelectionCheckbox selected={selectedSet.has(item.id)} />
                  <span>{item.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

function SelectionCheckbox({ selected }: { selected: boolean }) {
  return (
    <div
      className={cn(
        'border-primary flex size-4 items-center justify-center rounded-sm border',
        selected
          ? 'bg-primary text-primary-foreground'
          : 'opacity-50 [&_svg]:invisible'
      )}
    >
      <CheckIcon className='text-background h-4 w-4' />
    </div>
  )
}
