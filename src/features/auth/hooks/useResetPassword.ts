import { useMutation } from '@tanstack/react-query'
import { resetPassword } from '@/api'
import type { ResetPasswordRequest, ResetPasswordResponse } from '@/types'
import i18next from 'i18next'
import { toast } from 'sonner'

/**
 * Hook for resetting password with hash token from email
 *
 * Completes password reset flow using token from forgot password email
 *
 * @returns Mutation object with:
 * - mutate: Function to trigger password reset
 * - isPending: Loading state
 * - isError: Error state
 * - error: Error object if request failed
 *
 * @example
 * ```typescript
 * const resetPasswordMutation = useResetPassword()
 *
 * resetPasswordMutation.mutate(
 *   { hash: 'ABC123', password: 'newPassword123' },
 *   {
 *     onSuccess: (data) => {
 *       console.log(data.message)
 *       navigate({ to: '/sign-in' })
 *     }
 *   }
 * )
 * ```
 */
export function useResetPassword() {
  return useMutation<ResetPasswordResponse, Error, ResetPasswordRequest>({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      toast.success(data.message || 'Password reset successfully')
    },
    onError: (error: Error) => {
      toast.error(
        error.message ||
          i18next.t('failedToResetPassword', 'Failed to reset password')
      )
    },
  })
}
