import { config } from '@/config/env'

const LANDING_URL = import.meta.env.VITE_LANDING_URL ?? ''

const legalLinks = [
  { path: '/tos', label: 'Terms of Service' },
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '/cookies', label: 'Cookies' },
  { path: '/acceptable-use', label: 'Acceptable Use' },
  { path: '/gdpr', label: 'GDPR' },
] as const

export function AuthFooter() {
  return (
    <footer className='border-border border-t'>
      <div className='flex flex-col items-center justify-between gap-6 px-4 py-8 sm:px-8 md:flex-row'>
        <p className='text-muted-foreground text-center text-xs font-medium md:text-start'>
          &copy; {new Date().getFullYear()} {config.APP_NAME}. All rights
          reserved.
        </p>
        <div className='flex flex-wrap items-center justify-center gap-6 md:gap-8'>
          {legalLinks.map((link) => (
            <a
              key={link.path}
              href={`${LANDING_URL}${link.path}`}
              className='text-muted-foreground hover:text-primary text-xs font-medium transition-colors'
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
