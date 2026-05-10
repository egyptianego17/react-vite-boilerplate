import { useSearch } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared-components/ui/card'
import { useTranslation } from 'react-i18next'
import { AuthLayout } from '../auth-layout'
import { VerifyEmailForm } from './components/verify-email-form'

export function VerifyEmail() {
  const { t } = useTranslation()
  const { email } = useSearch({ from: '/(auth)/verify-email' })

  return (
    <AuthLayout>
      <Card className='gap-4'>
        <CardHeader>
          <CardTitle className='text-base tracking-tight'>
            {t('verifyYourEmail', 'Verify your email')}
          </CardTitle>
          <CardDescription>
            {t(
              'weSentA16characterVerificationCodeTo',
              'We sent a 16-character verification code to'
            )}{' '}
            {email ? (
              <strong>{email}</strong>
            ) : (
              t('yourEmailAddress', 'your email address')
            )}
            .{' '}
            {t(
              'enterTheCodeBelowToActivateYourAccount',
              'Enter the code below to activate your account.'
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VerifyEmailForm email={email} />
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
