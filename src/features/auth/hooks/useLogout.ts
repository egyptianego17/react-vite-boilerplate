import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import i18next from 'i18next'
import { toast } from 'sonner'
import { logout } from '@/api'
import { COOKIE_KEYS, LOCAL_STORAGE_KEYS } from '@/config/constants'
import { useAuthStore } from '@/store/slices/authStore'
import { useUIStore } from '@/store/slices/uiStore'
import { removeCookie } from '@/utils/helpers/cookies'

/**
 * Logout hook - clears auth state, query cache, UI state, and redirects to sign-in.
 *
 * Wire any additional Zustand stores you add (e.g. site store, widget store)
 * into `clearAllState` so they reset on logout.
 */
export function useLogout() {
  const queryClient = useQueryClient()
  const resetAuth = useAuthStore((state) => state.reset)
  const resetUI = useUIStore((state) => state.reset)
  const router = useRouter()

  const clearAllState = () => {
    queryClient.clear()
    resetAuth()
    resetUI()

    const language = localStorage.getItem(LOCAL_STORAGE_KEYS.LANGUAGE)
    localStorage.clear()
    if (language !== null) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.LANGUAGE, language)
    }
    sessionStorage.clear()

    removeCookie(COOKIE_KEYS.SIDEBAR_STATE)
  }

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      clearAllState()
      router.navigate({ to: '/sign-in' })
      toast.success(
        i18next.t('loggedOutSuccessfully', 'Logged out successfully')
      )
    },
    onError: (error: Error) => {
      clearAllState()
      router.navigate({ to: '/sign-in' })
      toast.error(error.message || i18next.t('failedToLogout', 'Logout failed'))
    },
  })
}
