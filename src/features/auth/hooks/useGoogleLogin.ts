import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { googleLogin } from '@/api'
import { useAuthStore } from '@/store'
import i18next from 'i18next'
import { toast } from 'sonner'

/**
 * Hook for Google OAuth authentication
 *
 * Provides functionality to authenticate users using Google ID tokens.
 * Handles success/error states and navigation after successful authentication.
 *
 * @returns TanStack Query mutation object with Google login functionality
 *
 * @example
 * ```typescript
 * function GoogleSignInButton() {
 *   const { mutate: loginWithGoogle, isPending } = useGoogleLogin()
 *
 *   const handleGoogleResponse = (credential: string) => {
 *     loginWithGoogle({ idToken: credential, turnstileToken: 'dev-bypass-token' })
 *   }
 *
 *   return <GoogleButton onSuccess={handleGoogleResponse} disabled={isPending} />
 * }
 * ```
 */
export function useGoogleLogin() {
  const navigate = useNavigate()
  const { setUser, setTokens } = useAuthStore()

  return useMutation({
    mutationFn: googleLogin,
    onSuccess: (response) => {
      /* Store user authentication data */
      setUser(response.user)
      setTokens({
        token: response.accessToken.token,
        expiresIn: response.accessToken.expiresIn,
        refreshToken: response.refreshToken,
      })

      /* Show success message */
      toast.success(
        i18next.t(
          'successfullySignedInWithGoogle',
          'Successfully signed in with Google!'
        )
      )

      /* Navigate to dashboard or intended destination */
      navigate({ to: '/' })
    },
    onError: (error: Error) => {
      toast.error(
        error.message ||
          i18next.t('failedToSignInWithGoogle', 'Failed to sign in with Google')
      )
    },
  })
}
