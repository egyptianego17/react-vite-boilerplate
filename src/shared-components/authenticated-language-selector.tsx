import { useCallback } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import i18next from 'i18next'
import { toast } from 'sonner'
import { updateSettings } from '@/api'
import { queryKeys } from '@/api/utils/queryKeys'
import { useAuthStore } from '@/store/slices/authStore'
import { LanguageSelector } from './language-selector'

/**
 * Authenticated variant: persists the language to the user's profile via
 * PATCH /users/me/settings so the backend can return the right locale on
 * subsequent sessions.
 */
export function AuthenticatedLanguageSelector() {
  const queryClient = useQueryClient()
  const updateUser = useAuthStore((state) => state.updateUserProfile)

  const { mutate } = useMutation({
    mutationFn: updateSettings,
    onSuccess: (user) => {
      updateUser(user)
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.profileSync() })
    },
    onError: (error: Error) => {
      toast.error(
        error.message ||
          i18next.t('failedToUpdateLanguage', 'Failed to update language')
      )
    },
  })

  const handleLanguageChange = useCallback(
    (language: string) => {
      mutate({ language })
    },
    [mutate]
  )

  return <LanguageSelector onLanguageChange={handleLanguageChange} />
}
