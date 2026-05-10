import { useTranslation } from 'react-i18next'
import { useLayout } from '@/app/providers'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarSeparator,
} from '@/shared-components/ui/sidebar'
import { getSidebarData } from './constants/sidebar-data'
import { NavGroup } from './nav-group'
import { SidebarLogo } from './sidebar-logo'

export function AppSidebar() {
  const { collapsible, variant } = useLayout()
  const { t } = useTranslation()
  const sidebarData = getSidebarData(t)

  return (
    <Sidebar collapsible={collapsible} variant={variant}>
      <SidebarHeader className='gap-0 p-0'>
        <SidebarLogo />
      </SidebarHeader>
      <SidebarSeparator className='mx-0' />
      <SidebarContent className='gap-0'>
        {sidebarData.navGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
