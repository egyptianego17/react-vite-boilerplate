import { z } from 'zod'
import type { TFunction } from 'i18next'

export const RESET_PASSWORD_HASH_LENGTH = 16
export const PASSWORD_MAX_LENGTH = 72

export const forgotPasswordSchema = (t: TFunction) =>
  z.object({
    email: z.email({
      error: t(
        'pleaseEnterAValidEmailAddress',
        'Please enter a valid email address'
      ),
    }),
  })

export const resetPasswordSchema = (t: TFunction) =>
  z
    .object({
      hash: z
        .string()
        .length(
          RESET_PASSWORD_HASH_LENGTH,
          t(
            'resetCodeMustBeExactly16Characters',
            'Reset code must be exactly 16 characters.'
          )
        ),
      password: z
        .string()
        .min(1, t('pleaseEnterYourPassword', 'Please enter your password'))
        .min(
          6,
          t(
            'passwordMustBeAtLeast6Characters',
            'Password must be at least 6 characters'
          )
        )
        .max(
          PASSWORD_MAX_LENGTH,
          t(
            'passwordMustBeAtMost72Characters',
            'Password must be at most 72 characters'
          )
        ),
      confirmPassword: z
        .string()
        .min(1, t('pleaseConfirmYourPassword', 'Please confirm your password')),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('passwordsDontMatch', "Passwords don't match"),
      path: ['confirmPassword'],
    })

export type ForgotPasswordRequest = z.infer<
  ReturnType<typeof forgotPasswordSchema>
>
export type ResetPasswordFormValues = z.infer<
  ReturnType<typeof resetPasswordSchema>
>
