import { useMutation } from '@tanstack/react-query'
import { refreshToken } from '@/api'
import { useAuthStore } from '@/store/slices/authStore'
import type { RefreshTokenResponse } from '@/types'
import i18next from 'i18next'
import { toast } from 'sonner'

/**
 * Refresh token hook - Refreshes access token using refresh token
 *
 * Automatically called when access token is about to expire.
 * On failure, clears auth state and redirects to login.
 *
 * @returns TanStack Query mutation for token refresh
 *
 * @example
 * ```typescript
 * function TokenManager() {
 *   const { mutate: refresh } = useRefreshToken()
 *   const refreshToken = useAuthStore((state) => state.refreshToken)
 *
 *   useEffect(() => {
 *     // Refresh before token expires
 *     if (isTokenExpiringSoon) {
 *       refresh(refreshToken)
 *     }
 *   }, [isTokenExpiringSoon])
 * }
 * ```
 */
export function useRefreshToken() {
  const { setTokens, reset } = useAuthStore()

  return useMutation({
    mutationFn: refreshToken,
    onSuccess: (data: RefreshTokenResponse) => {
      /* Update all tokens in store */
      setTokens({
        token: data.accessToken.token,
        expiresIn: data.accessToken.expiresIn,
        refreshToken: data.refreshToken,
      })
    },
    onError: (_error: Error) => {
      /* If refresh fails, user needs to log in again */
      reset()
      toast.error(
        i18next.t(
          'sessionExpiredPleaseSignInAgain',
          'Session expired. Please sign in again.'
        )
      )

      /* Redirect to login page */
      window.location.href = '/sign-in'
    },
  })
}
