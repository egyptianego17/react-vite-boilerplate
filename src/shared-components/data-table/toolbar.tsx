import { useState, useEffect, useRef } from 'react'
import { Cross2Icon } from '@radix-ui/react-icons'
import { type Table } from '@tanstack/react-table'
import { Button } from '@/shared-components/ui/button'
import { Input } from '@/shared-components/ui/input'
import { useDebounce } from '@/shared-hooks/useDebounce'
import i18next from 'i18next'
import { useTranslation } from 'react-i18next'
import { DataTableFacetedFilter } from './faceted-filter'
import { DataTableViewOptions } from './view-options'

type DataTableToolbarProps<TData> = {
  table: Table<TData>
  searchPlaceholder?: string
  searchKey?: string
  filters?: {
    columnId: string
    title: string
    options: {
      label: string
      value: string
      icon?: React.ComponentType<{ className?: string }>
    }[]
  }[]
  children?: React.ReactNode
}

export function DataTableToolbar<TData>({
  table,
  searchPlaceholder = i18next.t('filter', 'Filter...'),
  searchKey,
  filters = [],
  children,
}: DataTableToolbarProps<TData>) {
  const { t } = useTranslation()
  const raw = searchKey
    ? table.getColumn(searchKey)?.getFilterValue()
    : table.getState().globalFilter

  const tableFilterValue = typeof raw === 'string' ? raw : ''

  const [searchValue, setSearchValue] = useState<string>(tableFilterValue)
  const debouncedValue = useDebounce(searchValue, 300)
  const lastPushedRef = useRef(tableFilterValue)

  // Push debounced value to the table filter
  useEffect(() => {
    lastPushedRef.current = debouncedValue
    if (searchKey) {
      table.getColumn(searchKey)?.setFilterValue(debouncedValue)
    } else {
      table.setGlobalFilter(debouncedValue)
    }
  }, [debouncedValue, searchKey, table])

  // Sync external changes (e.g. back navigation) to local state
  useEffect(() => {
    if (tableFilterValue !== lastPushedRef.current) {
      setSearchValue(tableFilterValue)
      lastPushedRef.current = tableFilterValue
    }
  }, [tableFilterValue])

  const isFiltered =
    table.getState().columnFilters.length > 0 || table.getState().globalFilter

  return (
    <div className='flex items-center justify-between'>
      <div className='flex flex-1 flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:space-x-2'>
        <Input
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          className='h-8 w-full sm:w-[150px] lg:w-[250px]'
        />
        <div className='flex gap-x-2'>
          {filters.map((filter) => {
            const column = table.getColumn(filter.columnId)
            if (!column) return null
            return (
              <DataTableFacetedFilter
                key={filter.columnId}
                column={column}
                title={filter.title}
                options={filter.options}
              />
            )
          })}
          {children}
        </div>
        {isFiltered && (
          <Button
            variant='ghost'
            onClick={() => {
              setSearchValue('')
              table.resetColumnFilters()
              table.setGlobalFilter('')
            }}
            className='h-8 px-2 lg:px-3'
          >
            {t('reset', 'Reset')}
            <Cross2Icon className='ms-2 h-4 w-4' />
          </Button>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  )
}
