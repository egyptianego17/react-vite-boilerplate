import { z } from 'zod'
import type { TFunction } from 'i18next'

import { PASSWORD_MAX_LENGTH } from './password.schema'

export const loginSchema = (t: TFunction) =>
  z.object({
    email: z.email({
      error: t(
        'pleaseEnterAValidEmailAddress',
        'Please enter a valid email address'
      ),
    }),
    password: z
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
      ),
    turnstileToken: z
      .string()
      .min(
        1,
        t(
          'pleaseCompleteTheSecurityVerification',
          'Please complete the security verification'
        )
      ),
  })

export type LoginRequest = z.infer<ReturnType<typeof loginSchema>>
