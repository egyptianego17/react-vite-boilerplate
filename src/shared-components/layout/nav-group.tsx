import { type ReactNode } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/shared-components/ui/collapsible'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared-components/ui/dropdown-menu'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/shared-components/ui/sidebar'
import { useSidebar } from '@/shared-components/ui/use-sidebar'
import { cn } from '@/utils'
import { ChevronRight } from 'lucide-react'
import { useMembershipPermissions } from '@/shared-hooks'
import { useNavPermissions } from './hooks/use-nav-permissions'
import {
  type NavCollapsible,
  type NavItem,
  type NavLink,
  type NavGroup as NavGroupProps,
} from './types'

function useNavItemFilter() {
  const { hasMinimumRole } = useMembershipPermissions()
  const permissions = useNavPermissions()

  return <
    T extends {
      requiredRole?: Parameters<typeof hasMinimumRole>[0]
      requiredPermission?: string
    },
  >(
    items: T[]
  ): T[] =>
    items.filter((item) => {
      if (item.requiredRole && !hasMinimumRole(item.requiredRole)) return false
      if (item.requiredPermission && !permissions[item.requiredPermission])
        return false
      return true
    })
}

export function NavGroup({ title, items }: NavGroupProps) {
  const { state, isMobile } = useSidebar()
  const isCollapsed = state === 'collapsed' && !isMobile
  const href = useLocation({ select: (location) => location.href })
  const filterItems = useNavItemFilter()

  const filteredItems = filterItems(items)

  if (filteredItems.length === 0) return null

  return (
    <SidebarGroup className={cn(isCollapsed && 'py-1')}>
      <SidebarGroupLabel className='text-sidebar-section-label'>
        {title}
      </SidebarGroupLabel>
      <SidebarMenu>
        {filteredItems.map((item) => {
          const key = `${item.title}-${item.url}`

          if (!item.items)
            return <SidebarMenuLink key={key} item={item} href={href} />

          if (state === 'collapsed' && !isMobile)
            return (
              <SidebarMenuCollapsedDropdown key={key} item={item} href={href} />
            )

          return <SidebarMenuCollapsible key={key} item={item} href={href} />
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}

function NotificationBadge({ count }: { count: number }) {
  const display = count > 9 ? '9+' : String(count)
  return (
    <span className='bg-destructive text-destructive-foreground absolute -end-1 -top-1 flex size-4 items-center justify-center rounded-full text-[0.6rem] leading-none font-bold'>
      {display}
    </span>
  )
}

function NavBadge({ children }: { children: ReactNode }) {
  return (
    <span className='bg-sidebar-accent text-sidebar-foreground/60 ms-auto rounded-md px-1.5 py-0.5 text-[0.6rem] font-medium'>
      {children}
    </span>
  )
}

function SidebarMenuLink({ item, href }: { item: NavLink; href: string }) {
  const { setOpenMobile } = useSidebar()
  const isActive = checkIsActive(href, item)

  if (item.disabled) {
    return (
      <SidebarMenuItem>
        <SidebarMenuButton
          tooltip={item.title}
          className='my-0.5 h-9 cursor-not-allowed opacity-50'
        >
          <span className='relative'>
            {item.icon && <item.icon className='size-4' />}
          </span>
          <span>{item.title}</span>
          {item.badge && <NavBadge>{item.badge}</NavBadge>}
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={item.title}
        className={cn(
          'my-0.5 h-9',
          isActive &&
            'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
        )}
      >
        <Link to={item.url} onClick={() => setOpenMobile(false)}>
          <span className='relative'>
            {item.icon && <item.icon className='size-4' />}
            {item.notificationCount != null && item.notificationCount > 0 && (
              <NotificationBadge count={item.notificationCount} />
            )}
          </span>
          <span>{item.title}</span>
          {item.badge && <NavBadge>{item.badge}</NavBadge>}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

function SidebarMenuCollapsible({
  item,
  href,
}: {
  item: NavCollapsible
  href: string
}) {
  const { setOpenMobile } = useSidebar()
  const filterItems = useNavItemFilter()
  const isParentActive = checkIsActive(href, item)

  const filteredSubItems = filterItems(item.items)

  if (filteredSubItems.length === 0) return null

  return (
    <Collapsible
      asChild
      defaultOpen={checkIsActive(href, item, true)}
      className='group/collapsible'
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            className={cn(
              'my-0.5 h-9',
              isParentActive &&
                'bg-sidebar-accent/50 text-sidebar-accent-foreground font-medium'
            )}
          >
            <span className='relative'>
              {item.icon && <item.icon className='size-4' />}
              {item.notificationCount != null && item.notificationCount > 0 && (
                <NotificationBadge count={item.notificationCount} />
              )}
            </span>
            <span>{item.title}</span>
            {item.badge && <NavBadge>{item.badge}</NavBadge>}
            <ChevronRight className='ms-auto transition-transform duration-150 group-data-[state=open]/collapsible:rotate-90' />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent className='CollapsibleContent'>
          <SidebarMenuSub>
            {filteredSubItems.map((subItem) => (
              <SidebarMenuSubItem key={subItem.title}>
                <SidebarMenuSubButton
                  asChild
                  isActive={checkIsActive(href, subItem)}
                >
                  <Link to={subItem.url} onClick={() => setOpenMobile(false)}>
                    {subItem.icon && <subItem.icon />}
                    <span>{subItem.title}</span>
                    {subItem.badge && <NavBadge>{subItem.badge}</NavBadge>}
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

function SidebarMenuCollapsedDropdown({
  item,
  href,
}: {
  item: NavCollapsible
  href: string
}) {
  const filterItems = useNavItemFilter()
  const isActive = checkIsActive(href, item)

  const filteredSubItems = filterItems(item.items)

  if (filteredSubItems.length === 0) return null

  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            isActive={isActive}
            className={cn(
              isActive &&
                'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
            )}
          >
            <span className='relative'>
              {item.icon && <item.icon className='size-4' />}
              {item.notificationCount != null && item.notificationCount > 0 && (
                <NotificationBadge count={item.notificationCount} />
              )}
            </span>
            <span>{item.title}</span>
            {item.badge && <NavBadge>{item.badge}</NavBadge>}
            <ChevronRight className='ms-auto transition-transform duration-150 group-data-[state=open]/collapsible:rotate-90' />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side='right' align='start' sideOffset={4}>
          <DropdownMenuLabel>
            {item.title} {item.badge ? `(${item.badge})` : ''}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {filteredSubItems.map((sub) => (
            <DropdownMenuItem key={`${sub.title}-${sub.url}`} asChild>
              <Link
                to={sub.url}
                className={cn(checkIsActive(href, sub) && 'bg-secondary')}
              >
                {sub.icon && <sub.icon />}
                <span className='max-w-52 text-wrap'>{sub.title}</span>
                {sub.badge && (
                  <span className='ms-auto text-xs'>{sub.badge}</span>
                )}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  )
}

function checkIsActive(href: string, item: NavItem, mainNav = false) {
  return (
    href === item.url ||
    href.split('?')[0] === item.url ||
    !!item?.items?.some((i) => i.url === href) ||
    (mainNav &&
      href.split('/')[1] !== '' &&
      href.split('/')[1] === item?.url?.split('/')[1])
  )
}
