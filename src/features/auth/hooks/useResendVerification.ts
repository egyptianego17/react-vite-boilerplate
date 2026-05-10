import { useMutation } from '@tanstack/react-query'
import { resendVerification } from '@/api'
import i18next from 'i18next'
import { toast } from 'sonner'

export function useResendVerification() {
  return useMutation<{ message: string }, Error, string>({
    mutationFn: resendVerification,
    onSuccess: () => {
      toast.success(
        i18next.t(
          'verificationEmailResentPleaseCheckYourInbox',
          'Verification email resent. Please check your inbox.'
        )
      )
    },
    onError: () => {
      toast.error(
        i18next.t(
          'failedToResendVerificationEmail',
          'Failed to resend verification email.'
        )
      )
    },
  })
}
