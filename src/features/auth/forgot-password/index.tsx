import { Link } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared-components/ui/card'
import { useTranslation } from 'react-i18next'
import { AuthLayout } from '../auth-layout'
import { ForgotPasswordForm } from './components/forgot-password-form'

export function ForgotPassword() {
  const { t } = useTranslation()
  return (
    <AuthLayout>
      <Card className='mx-2 w-full gap-4 sm:mx-0'>
        <CardHeader className='px-3 sm:px-6'>
          <CardTitle className='text-lg tracking-tight'>
            {t('forgotPassword', 'Forgot Password')}
          </CardTitle>
          <CardDescription>
            {t(
              'enterYourRegisteredEmailAndWeWillSendYouALinkToResetYourPassword',
              'Enter your registered email and we will send you a link to reset your password.'
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className='px-3 sm:px-6'>
          <ForgotPasswordForm />
        </CardContent>
        <CardFooter className='px-3 sm:px-6'>
          <p className='text-muted-foreground mx-auto px-8 text-center text-sm text-balance'>
            {t('dontHaveAnAccount', "Don't have an account?")}{' '}
            <Link
              to='/sign-up'
              className='hover:text-primary underline underline-offset-4'
            >
              {t('signUp2', 'Sign up')}
            </Link>
            .
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
