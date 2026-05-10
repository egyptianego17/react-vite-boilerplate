import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { config } from '@/config/env'
import { Button } from '@/shared-components/ui/button'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { IconGoogle } from '@/assets/brand-icons'
import { useGoogleLogin } from '@/features/auth/hooks/useGoogleLogin'

interface GoogleSignInProps {
  disabled?: boolean
  className?: string
}

interface GoogleSignInRef {
  triggerSignIn: () => void
}

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string
            callback: (response: { credential: string }) => void
          }) => void
          renderButton: (
            element: HTMLElement,
            config: {
              type?: string
              theme?: string
              size?: string
              text?: string
            }
          ) => void
        }
      }
    }
  }
}

export const GoogleSignIn = forwardRef<GoogleSignInRef, GoogleSignInProps>(
  ({ disabled, className }, ref) => {
    const { t } = useTranslation()
    const googleLoginMutation = useGoogleLogin()
    const hiddenButtonRef = useRef<HTMLDivElement>(null)
    const [isGoogleReady, setIsGoogleReady] = useState(false)
    const isInitializedRef = useRef(false)

    const handleCredentialResponse = useCallback(
      (response: { credential: string }) => {
        if (!response.credential) return
        googleLoginMutation.mutate({ idToken: response.credential })
      },
      [googleLoginMutation]
    )

    const handleGoogleSignIn = useCallback(() => {
      if (!isGoogleReady) {
        toast.error(
          t(
            'googleSignInIsStillLoadingPleaseTryAgain',
            'Google Sign-In is still loading. Please try again.'
          )
        )
        return
      }

      const googleButton = hiddenButtonRef.current?.querySelector(
        'div[role="button"]'
      ) as HTMLElement
      if (googleButton) {
        googleButton.click()
      } else {
        toast.error(
          t(
            'googleSignInIsNotReadyPleaseRefreshThePage',
            'Google Sign-In is not ready. Please refresh the page.'
          )
        )
      }
    }, [isGoogleReady, t])

    useEffect(() => {
      const checkGoogleLoaded = () => {
        if (window.google?.accounts?.id) {
          setIsGoogleReady(true)
        }
      }

      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true

      script.onload = () => {
        checkGoogleLoaded()
      }

      script.onerror = () => {
        toast.error(
          t(
            'failedToLoadGoogleSigninPleaseCheckYourConnection',
            'Failed to load Google Sign-In. Please check your connection.'
          )
        )
        setIsGoogleReady(false)
      }

      const existingScript = document.querySelector(
        'script[src="https://accounts.google.com/gsi/client"]'
      )

      if (existingScript) {
        checkGoogleLoaded()
      } else {
        document.head.appendChild(script)
      }

      return () => {
        if (!existingScript && script.parentNode) {
          script.parentNode.removeChild(script)
        }
      }
    }, [t])

    useEffect(() => {
      if (
        !isGoogleReady ||
        !hiddenButtonRef.current ||
        isInitializedRef.current
      ) {
        return
      }

      const clientId = config.AUTH.GOOGLE_CLIENT_ID
      if (!clientId) {
        toast.error(
          t(
            'googleClientIdIsNotConfigured',
            'Google Client ID is not configured.'
          )
        )
        return
      }

      try {
        window.google!.accounts.id.initialize({
          client_id: clientId,
          callback: handleCredentialResponse,
        })

        window.google!.accounts.id.renderButton(hiddenButtonRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
        })

        isInitializedRef.current = true
      } catch {
        toast.error(
          t(
            'failedToInitializeGoogleSignIn',
            'Failed to initialize Google Sign-In.'
          )
        )
        setIsGoogleReady(false)
      }
    }, [isGoogleReady, handleCredentialResponse, t])

    useImperativeHandle(
      ref,
      () => ({
        triggerSignIn: handleGoogleSignIn,
      }),
      [handleGoogleSignIn]
    )

    return (
      <>
        <div ref={hiddenButtonRef} style={{ display: 'none' }} />

        <Button
          type='button'
          variant='outline'
          className={cn('w-full', className)}
          disabled={disabled || googleLoginMutation.isPending || !isGoogleReady}
          onClick={handleGoogleSignIn}
        >
          <IconGoogle className='h-4 w-4' />
          {t('continueWithGoogle', 'Continue with Google')}
        </Button>
      </>
    )
  }
)
