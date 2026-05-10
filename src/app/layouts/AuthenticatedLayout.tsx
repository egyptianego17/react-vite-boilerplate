import { Outlet } from '@tanstack/react-router'
import { LayoutProvider } from '@/app/providers/LayoutProvider'
import { SearchProvider } from '@/app/providers/SearchProvider'
import { AppSidebar } from '@/shared-components/layout/app-sidebar'
import { SkipToMain } from '@/shared-components/skip-to-main'
import { SidebarInset, SidebarProvider } from '@/shared-components/ui/sidebar'
import { cn } from '@/utils'
import { getCookie } from '@/utils/helpers/cookies'

type AuthenticatedLayoutProps = {
  children?: React.ReactNode
}

export function AuthenticatedLayout({ children }: AuthenticatedLayoutProps) {
  const defaultOpen = getCookie('sidebar_state') !== 'false'

  return (
    <SearchProvider>
      <LayoutProvider>
        <SidebarProvider defaultOpen={defaultOpen}>
          <SkipToMain />
          <AppSidebar />
          <SidebarInset
            className={cn(
              '@container/content',
              'has-[[data-layout=fixed]]:h-svh',
              'peer-data-[variant=inset]:has-[[data-layout=fixed]]:h-[calc(100svh-(var(--spacing)*4))]'
            )}
          >
            {children ?? <Outlet />}
          </SidebarInset>
        </SidebarProvider>
      </LayoutProvider>
    </SearchProvider>
  )
}
