import { Button } from '@/shared-components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared-components/ui/dropdown-menu'
import { cn } from '@/utils'
import { Check, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { LANGUAGE_OPTIONS } from '@/constants/languages'

interface LanguageSelectorProps {
  onLanguageChange?: (language: string) => void
}

export function LanguageSelector({ onLanguageChange }: LanguageSelectorProps) {
  const { t, i18n } = useTranslation()

  const handleChange = (language: string) => {
    i18n.changeLanguage(language)
    onLanguageChange?.(language)
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon' className='scale-95 rounded-full'>
          <Globe className='size-[1.2rem]' />
          <span className='sr-only'>
            {t('changeLanguage', 'Change language')}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        {LANGUAGE_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => handleChange(option.value)}
          >
            {option.label}
            <Check
              size={14}
              className={cn(
                'ms-auto',
                i18n.language !== option.value && 'hidden'
              )}
            />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
