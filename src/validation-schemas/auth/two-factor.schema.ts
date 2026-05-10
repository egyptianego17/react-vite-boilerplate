import { z } from 'zod'
import type { TFunction } from 'i18next'

import { PASSWORD_MAX_LENGTH } from './password.schema'

const passwordField = (t: TFunction) =>
  z
    .string()
    .min(1, t('pleaseEnterYourPassword', 'Please enter your password'))
    .min(
      6,
      t(
        'passwordMustBeAtLeast6CharactersLong',
        'Password must be at least 6 characters long'
      )
    )
    .max(
      PASSWORD_MAX_LENGTH,
      t(
        'passwordMustBeAtMost72Characters',
        'Password must be at most 72 characters'
      )
    )

export const verifyTwoFactorSchema = (t: TFunction) =>
  z.object({
    code: z
      .string()
      .min(6, t('codeMustBe6Digits', 'Code must be 6 digits.'))
      .max(6, t('codeMustBe6Digits', 'Code must be 6 digits.'))
      .regex(
        /^\d+$/,
        t('codeMustContainOnlyNumbers', 'Code must contain only numbers')
      ),
  })

export const disableTwoFactorSchema = (t: TFunction) =>
  z.object({
    password: passwordField(t),
  })

export const enableTwoFactorSchema = (t: TFunction) =>
  z.object({
    code: z
      .string()
      .length(6, t('codeMustBe6Digits', 'Code must be 6 digits.')),
    password: passwordField(t),
  })

export type VerifyTwoFactorRequest = z.infer<
  ReturnType<typeof verifyTwoFactorSchema>
>
export type DisableTwoFactorRequest = z.infer<
  ReturnType<typeof disableTwoFactorSchema>
>
export type EnableTwoFactorValues = z.infer<
  ReturnType<typeof enableTwoFactorSchema>
>
