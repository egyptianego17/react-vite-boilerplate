import { useAuthStore } from '@/store'

export function useAuth() {
  const { user, accessToken, setUser, reset, setAccessToken, isTokenExpired } =
    useAuthStore()

  return {
    user,
    isAuthenticated: !!user && !!accessToken && !isTokenExpired(),
    accessToken,
    login: setUser,
    logout: reset,
    setToken: setAccessToken,
  }
}
