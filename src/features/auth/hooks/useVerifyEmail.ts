import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { verifyEmail } from '@/api'
import { useAuthStore } from '@/store'
import type { LoginSuccessResponse, VerifyEmailRequest } from '@/types'
import i18next from 'i18next'
import { toast } from 'sonner'

export function useVerifyEmail() {
  const navigate = useNavigate()
  const { setUser, setTokens } = useAuthStore()

  return useMutation<LoginSuccessResponse, Error, VerifyEmailRequest>({
    mutationFn: verifyEmail,
    onSuccess: (data) => {
      setUser(data.user)
      setTokens({
        token: data.accessToken.token,
        expiresIn: data.accessToken.expiresIn,
        refreshToken: data.refreshToken,
      })
      navigate({ to: '/', replace: true })
    },
    onError: (error: Error) => {
      toast.error(
        error.message ||
          i18next.t('failedToVerifyEmail', 'Failed to verify email')
      )
    },
  })
}
