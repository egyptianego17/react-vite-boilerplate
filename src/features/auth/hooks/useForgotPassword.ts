import { useMutation } from '@tanstack/react-query'
import { requestPasswordReset } from '@/api'
import type { ForgotPasswordResponse } from '@/types'
import type { ForgotPasswordRequest } from '@/validation-schemas/auth'
import i18next from 'i18next'
import { toast } from 'sonner'

/**
 * Hook for requesting password reset
 *
 * Sends password reset email to user
 *
 * @returns Mutation object with:
 * - mutate: Function to trigger forgot password request
 * - isPending: Loading state
 * - isError: Error state
 * - error: Error object if request failed
 *
 * @example
 * ```typescript
 * const forgotPasswordMutation = useForgotPassword()
 *
 * forgotPasswordMutation.mutate(
 *   { email: 'user@example.com' },
 *   {
 *     onSuccess: (data) => {
 *       console.log(data.message)
 *       navigate({ to: '/sign-in' })
 *     }
 *   }
 * )
 * ```
 */
export function useForgotPassword() {
  return useMutation<ForgotPasswordResponse, Error, ForgotPasswordRequest>({
    mutationFn: requestPasswordReset,
    onSuccess: (data) => {
      toast.success(data.message || 'Password reset email sent successfully')
    },
    onError: (error: Error) => {
      toast.error(
        error.message ||
          i18next.t(
            'failedToSendPasswordResetEmail',
            'Failed to send password reset email'
          )
      )
    },
  })
}
