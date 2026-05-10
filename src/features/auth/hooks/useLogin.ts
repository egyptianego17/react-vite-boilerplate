import { useMutation } from '@tanstack/react-query'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { login } from '@/api'
import { useAuthStore } from '@/store'
import { isFormattedApiError, requiresTwoFactor } from '@/types'
import i18next from 'i18next'
import { toast } from 'sonner'

/**
 * Login hook - Handles both normal login and 2FA flow
 *
 * Manages the authentication flow including:
 * - Normal email/password login
 * - Two-factor authentication redirect
 * - Token management
 * - Navigation after successful login
 *
 * @returns TanStack Query mutation for login operation
 *
 * @example
 * ```typescript
 * function LoginForm() {
 *   const { mutate: login, isPending } = useLogin()
 *
 *   const handleSubmit = (credentials) => {
 *     login(credentials)
 *   }
 *
 *   return <form onSubmit={handleSubmit}>...</form>
 * }
 * ```
 */
export function useLogin() {
  const navigate = useNavigate()
  const search = useSearch({ from: '/(auth)/sign-in' })
  const { setTempToken, setUser, setTokens } = useAuthStore()

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      /* Check if 2FA is required */
      if (requiresTwoFactor(data)) {
        /* Store temporary token for 2FA verification */
        setTempToken(data.tempToken)

        toast.info(
          i18next.t('pleaseEnterYour2faCode', 'Please enter your 2FA code')
        )

        /* Navigate to 2FA verification page with redirect parameter */
        navigate({
          to: '/verify-2fa',
          search: search?.redirect ? { redirect: search.redirect } : undefined,
        })
        return
      }

      /* Normal login without 2FA - set user and tokens */
      setUser(data.user)
      i18next.changeLanguage(data.user.settings?.language ?? undefined)
      setTokens({
        token: data.accessToken.token,
        expiresIn: data.accessToken.expiresIn,
        refreshToken: data.refreshToken,
      })

      toast.success(
        i18next.t('signedInSuccessfully', 'Signed in successfully!')
      )

      /* Navigate to redirected page or dashboard */
      const redirectTo = search?.redirect || '/'
      navigate({ to: redirectTo, replace: true })
    },
    onError: (error: unknown) => {
      if (
        isFormattedApiError(error) &&
        error.response?.status === 403 &&
        error.response.data.errorCode === 'error.emailNotVerified'
      ) {
        navigate({ to: '/verify-email', replace: true })
        return
      }

      toast.error(
        error instanceof Error
          ? error.message || i18next.t('failedToSignIn', 'Failed to sign in')
          : i18next.t('failedToSignIn', 'Failed to sign in')
      )
    },
  })
}
