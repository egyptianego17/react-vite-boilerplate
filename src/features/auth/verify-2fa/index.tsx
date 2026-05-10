import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared-components/ui/card'
import { useTranslation } from 'react-i18next'
import { AuthLayout } from '../auth-layout'
import { VerifyTwoFactorForm } from './components/verify-2fa-form'

export function VerifyTwoFactor() {
  const { t } = useTranslation()
  return (
    <AuthLayout>
      <Card className='gap-4'>
        <CardHeader>
          <CardTitle className='text-base tracking-tight'>
            {t('twofactorAuthentication', 'Two-Factor Authentication')}
          </CardTitle>
          <CardDescription>
            {t(
              'enterThe6digitCodeFromYourAuthenticatorAppToCompleteYourLogin',
              'Enter the 6-digit code from your authenticator app to complete your\n            login.'
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <VerifyTwoFactorForm />
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
