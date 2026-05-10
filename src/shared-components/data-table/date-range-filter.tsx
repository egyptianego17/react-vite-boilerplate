import { format } from 'date-fns'
import type { Column } from '@tanstack/react-table'
import { Badge } from '@/shared-components/ui/badge'
import { Button } from '@/shared-components/ui/button'
import { Calendar } from '@/shared-components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared-components/ui/popover'
import { Separator } from '@/shared-components/ui/separator'
import i18next from 'i18next'
import { CalendarIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface DataTableDateRangeFilterProps<TData> {
  fromColumn?: Column<TData, unknown>
  toColumn?: Column<TData, unknown>
  title?: string
}

export function DataTableDateRangeFilter<TData>({
  fromColumn,
  toColumn,
  title = i18next.t('dateRange', 'Date Range'),
}: DataTableDateRangeFilterProps<TData>) {
  const { t } = useTranslation()
  const fromValue = fromColumn?.getFilterValue() as string | undefined
  const toValue = toColumn?.getFilterValue() as string | undefined

  const fromDate = fromValue ? new Date(fromValue) : undefined
  const toDate = toValue ? new Date(toValue) : undefined

  const hasValue = fromValue || toValue

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline' size='sm' className='h-8 border-dashed'>
          <CalendarIcon className='size-4' />
          {title}
          {hasValue && (
            <>
              <Separator orientation='vertical' className='mx-2 h-4' />
              <Badge
                variant='secondary'
                className='rounded-sm px-1 font-normal'
              >
                {fromDate && toDate
                  ? t('valVal23', '{{val}} – {{val2}}', {
                      val: format(fromDate, 'MMM d'),
                      val2: format(toDate, 'MMM d'),
                    })
                  : fromDate
                    ? t('fromVal', 'From {{val}}', {
                        val: format(fromDate, 'MMM d'),
                      })
                    : toDate
                      ? t('toVal', 'To {{val}}', {
                          val: format(toDate, 'MMM d'),
                        })
                      : null}
              </Badge>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-auto p-0' align='start'>
        <div className='flex flex-col gap-2 p-3'>
          <div className='text-sm font-medium'>{t('from', 'From')}</div>
          <Calendar
            mode='single'
            selected={fromDate}
            onSelect={(date) => {
              fromColumn?.setFilterValue(
                date ? format(date, 'yyyy-MM-dd') : undefined
              )
            }}
            initialFocus
          />
          <Separator />
          <div className='text-sm font-medium'>{t('to', 'To')}</div>
          <Calendar
            mode='single'
            selected={toDate}
            onSelect={(date) => {
              toColumn?.setFilterValue(
                date ? format(date, 'yyyy-MM-dd') : undefined
              )
            }}
          />
          {hasValue && (
            <>
              <Separator />
              <Button
                variant='ghost'
                size='sm'
                className='justify-center'
                onClick={() => {
                  fromColumn?.setFilterValue(undefined)
                  toColumn?.setFilterValue(undefined)
                }}
              >
                {t('clearDates', 'Clear dates')}
              </Button>
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
