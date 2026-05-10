import { createFileRoute } from '@tanstack/react-router'
import { AuthenticatedLanguageSelector } from '@/shared-components/authenticated-language-selector'
import { ForbiddenError } from '@/shared-components/errors/forbidden'
import { GeneralError } from '@/shared-components/errors/general-error'
import { MaintenanceError } from '@/shared-components/errors/maintenance-error'
import { NotFoundError } from '@/shared-components/errors/not-found-error'
import { UnauthorisedError } from '@/shared-components/errors/unauthorized-error'
import { Header } from '@/shared-components/layout/header'
import { ProfileDropdown } from '@/shared-components/profile-dropdown'
import { Search } from '@/shared-components/search'
import { ThemeSwitch } from '@/shared-components/theme-switch'

export const Route = createFileRoute('/_authenticated/errors/$error')({
  component: RouteComponent,
})

function RouteComponent() {
  const { error } = Route.useParams()

  const errorMap: Record<string, React.ComponentType> = {
    unauthorized: UnauthorisedError,
    forbidden: ForbiddenError,
    'not-found': NotFoundError,
    'internal-server-error': GeneralError,
    'maintenance-error': MaintenanceError,
  }
  const ErrorComponent = errorMap[error] || NotFoundError

  return (
    <>
      <Header fixed className='border-b'>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <AuthenticatedLanguageSelector />
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>
      <div className='flex-1 [&>div]:h-full'>
        <ErrorComponent />
      </div>
    </>
  )
}
