import { z } from 'zod'
import type { TFunction } from 'i18next'
import { isValidPhoneNumber } from 'libphonenumber-js'

import { PASSWORD_MAX_LENGTH } from './password.schema'

export const registerSchema = (t: TFunction) =>
  z.object({
    firstName: z
      .string()
      .min(1, t('firstNameIsRequired', 'First name is required'))
      .min(
        2,
        t(
          'firstNameMustBeAtLeast2CharactersLong',
          'First name must be at least 2 characters long'
        )
      ),
    lastName: z
      .string()
      .min(1, t('lastNameIsRequired', 'Last name is required'))
      .min(
        2,
        t(
          'lastNameMustBeAtLeast2CharactersLong',
          'Last name must be at least 2 characters long'
        )
      ),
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
    phone: z
      .string()
      .min(1, t('phoneNumberIsRequired', 'Phone number is required'))
      .refine(
        (val) => isValidPhoneNumber(val),
        t('pleaseEnterAValidPhoneNumber', 'Please enter a valid phone number.')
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

export type RegisterRequest = z.infer<ReturnType<typeof registerSchema>>
