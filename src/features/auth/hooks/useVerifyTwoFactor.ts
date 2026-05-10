import { useMutation } from '@tanstack/react-query'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { verifyTwoFactor } from '@/api'
import { useAuthStore } from '@/store'
import i18next from 'i18next'
import { toast } from 'sonner'

/**
 * Verify 2FA hook - Verifies TOTP code during login
 *
 * Uses temporary token from initial login to verify the 2FA code.
 * On success, stores access token and completes the login process.
 *
 * @returns TanStack Query mutation for 2FA verification
 *
 * @example
 * ```typescript
 * function TwoFactorForm() {
 *   const { mutate: verify, isPending } = useVerifyTwoFactor()
 *   const tempToken = useAuthStore((state) => state.tempToken)
 *
 *   const handleSubmit = (code: string) => {
 *     verify({ tempToken, code })
 *   }
 *
 *   return <form onSubmit={handleSubmit}>...</form>
 * }
 * ```
 */
export function useVerifyTwoFactor() {
  const navigate = useNavigate()
  const search = useSearch({ from: '/(auth)/verify-2fa' })
  const { setTokens, setUser, clearTempToken } = useAuthStore()

  return useMutation({
    mutationFn: verifyTwoFactor,
    onSuccess: (data) => {
      /* Set user and access token after successful 2FA verification */
      setUser(data.user)
      setTokens({
        token: data.accessToken.token,
        expiresIn: data.accessToken.expiresIn,
        refreshToken: data.refreshToken,
      })

      /* Clear temporary token */
      clearTempToken()

      toast.success(
        i18next.t(
          'twoFactorAuthenticationVerified',
          'Two-factor authentication verified'
        )
      )

      /* Navigate to redirected page or dashboard */
      const redirectTo = search?.redirect || '/'
      navigate({ to: redirectTo, replace: true })
    },
    onError: (error: Error) => {
      toast.error(
        error.message || i18next.t('invalidTwoFactorCode', 'Invalid 2FA code')
      )
    },
  })
}
