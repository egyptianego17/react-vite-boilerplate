import { forwardRef, useImperativeHandle, useEffect } from 'react'
import { useTheme } from '@/app/providers/ThemeProvider'
import { FormControl, FormItem, FormMessage } from '@/shared-components/ui/form'
import { useTurnstile } from '@/shared-hooks/use-turnstile'
import { Turnstile } from '@marsidev/react-turnstile'
import { useTranslation } from 'react-i18next'

interface TurnstileFieldProps {
  value: string
  onChange: (value: string) => void
  onError?: () => void
  onExpire?: () => void
  className?: string
}

export interface TurnstileFieldRef {
  reset: () => void
  getResponse: () => string | undefined
  isExpired: () => boolean
}

export const TurnstileField = forwardRef<
  TurnstileFieldRef,
  TurnstileFieldProps
>(({ value, onChange, onError, onExpire, className }, ref) => {
  const { t } = useTranslation()
  const { turnstileRef, resetTurnstile, getTurnstileResponse, isExpired } =
    useTurnstile()
  const { resolvedTheme } = useTheme()

  // Auto-set bypass token in development mode
  useEffect(() => {
    if (import.meta.env.DEV && value !== 'dev-bypass-token') {
      onChange('dev-bypass-token')
    }
  }, [value, onChange])

  // Expose methods to parent component
  useImperativeHandle(ref, () => ({
    reset: () => {
      resetTurnstile()
      onChange('')
    },
    getResponse: getTurnstileResponse,
    isExpired,
  }))

  // Handle callbacks
  const handleError = () => {
    onChange('')
    onError?.()
  }

  const handleExpire = () => {
    onChange('')
    onExpire?.()
  }

  return (
    <FormItem className={className}>
      <FormControl>
        {import.meta.env.DEV ? (
          <div className='border-muted-foreground/30 bg-muted/20 w-full rounded-md border border-dashed p-3 text-center'>
            <p className='text-muted-foreground text-xs'>
              {t(
                'developmentModeCaptchaDisabled',
                'Development Mode - Captcha Disabled'
              )}
            </p>
            <input
              type='hidden'
              value='dev-bypass-token'
              onChange={() => {}} // Controlled by useEffect
            />
          </div>
        ) : (
          <div className='w-full [&_iframe]:!w-full [&>div]:!w-full'>
            <Turnstile
              ref={turnstileRef}
              siteKey={
                import.meta.env.VITE_TURNSTILE_SITE_KEY ||
                '1x00000000000000000000AA'
              }
              options={{
                theme: resolvedTheme as 'light' | 'dark',
                size: 'flexible',
              }}
              onSuccess={(token) => {
                onChange(token)
              }}
              onError={handleError}
              onExpire={handleExpire}
            />
          </div>
        )}
      </FormControl>
      <FormMessage />
    </FormItem>
  )
})
