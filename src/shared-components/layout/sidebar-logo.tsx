import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/shared-components/ui/tooltip'
import { useSidebar } from '@/shared-components/ui/use-sidebar'
import { useTranslation } from 'react-i18next'
import { Logo } from '@/assets/logo'

export function SidebarLogo() {
  const { t } = useTranslation()
  const { state, isMobile } = useSidebar()
  const isCollapsed = state === 'collapsed' && !isMobile

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div className='flex h-10 w-full items-center justify-center'>
            <Logo variant='square-white' className='size-6' />
          </div>
        </TooltipTrigger>
        <TooltipContent side='right'>
          {t('appName', 'App')}
        </TooltipContent>
      </Tooltip>
    )
  }

  return (
    <div className='flex items-center px-4 py-3'>
      <Logo variant='full-white' className='h-12 w-auto' />
    </div>
  )
}
