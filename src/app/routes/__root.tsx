import { type QueryClient } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { GeneralError } from '@/shared-components/errors/general-error'
import { NotFoundError } from '@/shared-components/errors/not-found-error'
import { useTokenManager } from '@/features/auth/hooks/useTokenManager'
import { NavigationProgress } from '@/shared-components/navigation-progress'
import { Toaster } from '@/shared-components/ui/sonner'

function RootComponent() {
  useTokenManager()

  return (
    <>
      <NavigationProgress />
      <Outlet />
      <Toaster />
      {import.meta.env.MODE === 'development' && (
        <>
          <ReactQueryDevtools buttonPosition='bottom-left' />
          <TanStackRouterDevtools position='bottom-right' />
        </>
      )}
    </>
  )
}

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: RootComponent,
  notFoundComponent: NotFoundError,
  errorComponent: GeneralError,
})
