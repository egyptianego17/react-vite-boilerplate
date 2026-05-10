import { AuthenticatedLanguageSelector } from './authenticated-language-selector'
import { Header } from './layout/header'
import { ProfileDropdown } from './profile-dropdown'
import { Search } from './search'
import { ThemeSwitch } from './theme-switch'

interface AppPageHeaderProps {
  title: string
  href: string
}

export function AppPageHeader(_props: AppPageHeaderProps) {
  return (
    <Header>
      <Search />
      <div className='ms-auto flex items-center space-x-4'>
        <AuthenticatedLanguageSelector />
        <ThemeSwitch />
        <ProfileDropdown />
      </div>
    </Header>
  )
}
