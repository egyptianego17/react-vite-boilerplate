import { useTheme } from '@/app/providers'
import { LanguageSelector } from '@/shared-components/language-selector'
import { ThemeSwitch } from '@/shared-components/theme-switch'
import { Logo } from '@/assets/logo'
import { AuthFooter } from './components/auth-footer'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { resolvedTheme } = useTheme()

  const logoVariant = resolvedTheme === 'dark' ? 'full-white' : 'full-colored'

  return (
    <div className='relative flex min-h-svh flex-col px-4 sm:px-6 lg:px-8'>
      <div className='absolute top-4 right-4 flex items-center gap-2'>
        <LanguageSelector />
        <ThemeSwitch />
      </div>
      <div className='mx-auto flex w-full flex-1 flex-col items-center justify-center space-y-2 py-8 sm:w-[480px] sm:p-8'>
        <div className='mb-4 flex items-center justify-center'>
          <Logo className='h-32' variant={logoVariant} />
        </div>
        {children}
      </div>
      <AuthFooter />
    </div>
  )
}
