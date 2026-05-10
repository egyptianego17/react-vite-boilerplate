import { type ImgHTMLAttributes } from 'react'
import { cn } from '@/utils'

export type LogoVariant =
  | 'full-black'
  | 'full-colored'
  | 'full-white'
  | 'square-black'
  | 'square-colored'
  | 'square-white'

interface LogoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  variant?: LogoVariant
}

/**
 * Drop your real logo SVGs into `public/images/` and update the mapping below.
 * Six variants are wired so the layout works for full-width and square placements
 * across light/dark/colored backgrounds without touching consumers.
 */
export function Logo({
  variant = 'square-colored',
  className,
  alt = 'Logo',
  ...props
}: LogoProps) {
  const logoSources: Record<LogoVariant, string> = {
    'full-black': '/images/logo-full-black.svg',
    'full-colored': '/images/logo-full-colored.svg',
    'full-white': '/images/logo-full-white.svg',
    'square-black': '/images/logo-square-black.svg',
    'square-colored': '/images/logo-square-colored.svg',
    'square-white': '/images/logo-square-white.svg',
  }

  return (
    <img
      src={logoSources[variant]}
      alt={alt}
      className={cn('h-6 w-auto', className)}
      {...props}
    />
  )
}
