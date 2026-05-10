import { useEffect } from 'react'
import { useAuthStore } from '@/store/slices/authStore'
import { useRefreshToken } from './useRefreshToken'

/**
 * Token manager hook - Automatically refreshes token before expiration
 *
 * Monitors token expiration and automatically refreshes when needed.
 * Should be called in app root component to maintain session.
 *
 * @returns Object containing refresh status
 *
 * @example
 * ```typescript
 * function App() {
 *   const { isRefreshing } = useTokenManager()
 *
 *   return (
 *     <div>
 *       {isRefreshing && <div>Refreshing session...</div>}
 *       <Routes />
 *     </div>
 *   )
 * }
 * ```
 */
export function useTokenManager() {
  const accessToken = useAuthStore((state) => state.accessToken)
  const refreshToken = useAuthStore((state) => state.refreshToken)
  const tokenExpires = useAuthStore((state) => state.tokenExpires)
  const reset = useAuthStore((state) => state.reset)
  const refreshTokenMutation = useRefreshToken()

  useEffect(() => {
    if (!accessToken || !refreshToken) {
      return
    }

    const checkAndRefresh = () => {
      if (refreshTokenMutation.isPending) return

      const now = Date.now()
      const timeUntilExpiry = tokenExpires - now

      /* Refresh if expired OR expiring within 5 minutes (300000 ms) */
      if (timeUntilExpiry <= 300000) {
        refreshTokenMutation.mutate(refreshToken)
      }
    }

    /* Immediate check on mount */
    checkAndRefresh()

    /* Then check every 60 seconds */
    const interval = setInterval(checkAndRefresh, 60000)
    return () => clearInterval(interval)
  }, [accessToken, refreshToken, tokenExpires, refreshTokenMutation, reset])

  return {
    isRefreshing: refreshTokenMutation.isPending,
  }
}
