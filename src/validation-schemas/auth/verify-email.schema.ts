import { z } from 'zod'
import type { TFunction } from 'i18next'

export const VERIFY_EMAIL_HASH_LENGTH = 16
export const CONFIRM_EMAIL_CHANGE_HASH_LENGTH = 6

export const verifyEmailSchema = (t: TFunction) =>
  z.object({
    hash: z
      .string()
      .length(
        VERIFY_EMAIL_HASH_LENGTH,
        t(
          'codeMustBeExactly16Characters',
          'Code must be exactly 16 characters.'
        )
      ),
  })

export const confirmEmailChangeSchema = (t: TFunction) =>
  z.object({
    hash: z
      .string()
      .length(
        CONFIRM_EMAIL_CHANGE_HASH_LENGTH,
        t('codeMustBeExactly6Characters', 'Code must be exactly 6 characters.')
      ),
  })

export const resendVerificationSchema = (t: TFunction) =>
  z.object({
    email: z.email({
      error: t(
        'pleaseEnterAValidEmailAddress',
        'Please enter a valid email address'
      ),
    }),
  })

export type VerifyEmailFormValues = z.infer<
  ReturnType<typeof verifyEmailSchema>
>
export type ConfirmEmailChangeFormValues = z.infer<
  ReturnType<typeof confirmEmailChangeSchema>
>
export type ResendVerificationRequest = z.infer<
  ReturnType<typeof resendVerificationSchema>
>
