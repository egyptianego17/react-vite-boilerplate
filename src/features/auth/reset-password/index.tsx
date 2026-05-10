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
import { ResetPasswordForm } from './components/reset-password-form'

export function ResetPassword() {
  const { t } = useTranslation()
  const search = useSearch({ from: '/(auth)/reset-password' })
  const hash = search?.hash as string | undefined

  return (
    <AuthLayout>
      <Card className='mx-2 w-full gap-4 sm:mx-0'>
        <CardHeader className='px-3 sm:px-6'>
          <CardTitle className='text-lg tracking-tight'>
            {t('resetPassword', 'Reset Password')}
          </CardTitle>
          <CardDescription>
            {t(
              'enterThe16characterCodeFromYourEmailAndYourNewPassword',
              'Enter the 16-character code from your email and your new password.'
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className='px-3 sm:px-6'>
          <ResetPasswordForm hash={hash} />
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
