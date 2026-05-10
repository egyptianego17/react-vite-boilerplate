import { format } from 'date-fns'
import { Button } from '@/shared-components/ui/button'
import { Calendar } from '@/shared-components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared-components/ui/popover'
import { cn } from '@/utils'
import i18next from 'i18next'
import { CalendarIcon, X } from 'lucide-react'
import { getDateLocale } from '@/utils/formatters/locale'

interface DueDatePickerProps {
  value?: Date
  onChange: (date: Date | undefined) => void
  disabled?: boolean
  placeholder?: string
  className?: string
}

export function DueDatePicker({
  value,
  onChange,
  disabled = false,
  placeholder = i18next.t('pickADate', 'Pick a date'),
  className,
}: DueDatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          className={cn(
            'w-full justify-between text-left font-normal',
            !value && 'text-muted-foreground',
            className
          )}
          disabled={disabled}
        >
          <span className='flex items-center'>
            <CalendarIcon className='mr-2 h-4 w-4' />
            {value
              ? format(value, 'PPP', { locale: getDateLocale() })
              : placeholder}
          </span>
          {value && !disabled && (
            <span
              role='button'
              tabIndex={0}
              aria-label={i18next.t('clearDate', 'Clear date')}
              className='hover:text-destructive ml-2 shrink-0 rounded-sm opacity-50 transition-opacity hover:opacity-100'
              onClick={(e) => {
                e.stopPropagation()
                onChange(undefined)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.stopPropagation()
                  e.preventDefault()
                  onChange(undefined)
                }
              }}
            >
              <X className='size-3.5' />
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-auto p-0' align='start'>
        <Calendar
          mode='single'
          selected={value}
          onSelect={onChange}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
