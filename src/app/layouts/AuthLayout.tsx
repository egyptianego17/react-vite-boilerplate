import { useTheme } from '@/app/providers'
import { Logo } from '@/assets/logo'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { resolvedTheme } = useTheme()

  const logoVariant = resolvedTheme === 'dark' ? 'full-white' : 'full-colored'

  return (
    <div className='container grid h-svh max-w-none items-center justify-center px-4 sm:px-6 lg:px-8'>
      <div className='mx-auto flex w-full flex-col justify-center space-y-2 py-8 sm:w-[480px] sm:p-8'>
        <div className='mb-4 flex items-center justify-center'>
          <Logo variant={logoVariant} className='h-2 p-1' />
        </div>
        {children}
      </div>
    </div>
  )
}
