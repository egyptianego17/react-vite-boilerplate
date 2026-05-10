import { useState, useMemo } from 'react'
import { TIMEZONES, type TimezoneOption } from '@/data/timezones'
import { cn } from '@/utils'
import i18next from 'i18next'
import { Check, ChevronsUpDown, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from './ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './ui/command'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'

const groupTimezonesByRegion = (timezones: TimezoneOption[]) => {
  const grouped: Record<string, TimezoneOption[]> = {}
  timezones.forEach((tz) => {
    if (!grouped[tz.region]) {
      grouped[tz.region] = []
    }
    grouped[tz.region].push(tz)
  })
  return grouped
}

const detectUserTimezone = (): string => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  } catch {
    return 'UTC'
  }
}

interface TimezoneSelectProps {
  value?: string
  onValueChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  showAutoDetect?: boolean
}

export function TimezoneSelect({
  value,
  onValueChange,
  placeholder = i18next.t('selectTimezone', 'Select timezone'),
  disabled = false,
  showAutoDetect = true,
}: TimezoneSelectProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const detectedTimezone = useMemo(() => detectUserTimezone(), [])
  const groupedTimezones = useMemo(() => groupTimezonesByRegion(TIMEZONES), [])
  const regions = [
    'UTC',
    'America',
    'Europe',
    'Asia',
    'Africa',
    'Australia',
    'Pacific',
    'Atlantic',
  ]

  const filteredTimezones = useMemo(() => {
    if (!searchQuery) return groupedTimezones

    const query = searchQuery.toLowerCase()
    const filtered: Record<string, TimezoneOption[]> = {}

    Object.entries(groupedTimezones).forEach(([region, timezones]) => {
      const matchingTimezones = timezones.filter(
        (tz) =>
          tz.label.toLowerCase().includes(query) ||
          tz.value.toLowerCase().includes(query) ||
          tz.offset.toLowerCase().includes(query) ||
          region.toLowerCase().includes(query)
      )

      if (matchingTimezones.length > 0) {
        filtered[region] = matchingTimezones
      }
    })

    return filtered
  }, [searchQuery, groupedTimezones])

  const selectedTimezone = useMemo(
    () => TIMEZONES.find((tz) => tz.value === value),
    [value]
  )

  const handleAutoDetect = () => {
    onValueChange(detectedTimezone)
    setOpen(false)
  }

  const handleSelect = (timezone: string) => {
    onValueChange(timezone)
    setOpen(false)
    setSearchQuery('')
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          disabled={disabled}
          className='w-full justify-between'
        >
          {selectedTimezone ? (
            <div className='flex w-full items-center justify-between'>
              <span className='truncate'>{selectedTimezone.label}</span>
              <span className='text-muted-foreground ml-2 text-xs'>
                {selectedTimezone.offset}
              </span>
            </div>
          ) : (
            <span className='text-muted-foreground'>{placeholder}</span>
          )}
          <ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-[400px] p-0' align='start'>
        <Command shouldFilter={false}>
          <CommandInput
            placeholder={t('searchTimezone', 'Search timezone...')}
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            <CommandEmpty>
              {t('noTimezoneFound', 'No timezone found.')}
            </CommandEmpty>

            {showAutoDetect && (
              <CommandGroup heading={t('quickSelect', 'Quick Select')}>
                <CommandItem
                  onSelect={handleAutoDetect}
                  className='cursor-pointer'
                >
                  <MapPin className='mr-2 h-4 w-4' />
                  <div className='flex w-full items-center justify-between'>
                    <span>
                      {t(
                        'autodetectDetectedtimezone',
                        'Auto-detect ({{detectedTimezone}})',
                        { detectedTimezone }
                      )}
                    </span>
                    <span className='text-muted-foreground text-xs'>
                      {TIMEZONES.find((tz) => tz.value === detectedTimezone)
                        ?.offset || ''}
                    </span>
                  </div>
                </CommandItem>
              </CommandGroup>
            )}

            {regions.map((region) => {
              const timezones = filteredTimezones[region]
              if (!timezones || timezones.length === 0) return null

              return (
                <CommandGroup key={region} heading={region}>
                  {timezones.map((tz) => (
                    <CommandItem
                      key={tz.value}
                      value={tz.value}
                      onSelect={() => handleSelect(tz.value)}
                      className='cursor-pointer'
                    >
                      <Check
                        className={cn(
                          'mr-2 h-4 w-4',
                          value === tz.value ? 'opacity-100' : 'opacity-0'
                        )}
                      />
                      <div className='flex w-full items-center justify-between'>
                        <span>{tz.label}</span>
                        <span className='text-muted-foreground ml-2 text-xs'>
                          {tz.offset}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )
            })}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
