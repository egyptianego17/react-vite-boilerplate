import { useMutation } from '@tanstack/react-query'
import { register } from '@/api'
import type { RegisterResponse } from '@/types'
import type { RegisterRequest } from '@/validation-schemas/auth'
import i18next from 'i18next'
import { toast } from 'sonner'

export function useRegister() {
  return useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: register,
    onSuccess: () => {
      toast.success(
        i18next.t(
          'accountCreatedPleaseCheckYourEmailToVerify',
          'Account created! Please check your email to verify.'
        )
      )
    },
    onError: (error: Error) => {
      toast.error(
        error.message ||
          i18next.t('failedToCreateAccount', 'Failed to create account')
      )
    },
  })
}
