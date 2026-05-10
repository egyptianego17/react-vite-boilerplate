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
import { LegalConsentFooter } from '../components/legal-consent-footer'
import { UserAuthForm } from './components/user-auth-form'

export function SignIn() {
  const { t } = useTranslation()

  return (
    <AuthLayout>
      <Card className='mx-2 w-full gap-4 sm:mx-0'>
        <CardHeader className='px-3 sm:px-6'>
          <CardTitle className='text-lg tracking-tight'>
            {t('signIn2', 'Sign in')}
          </CardTitle>
          <CardDescription>
            {t(
              'enterYourEmailAndPasswordBelowToLogIntoYourAccount',
              'Enter your email and password below to log into your account.'
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className='px-3 sm:px-6'>
          <UserAuthForm />
          <div className='mt-4 text-center'>
            <p className='text-muted-foreground text-sm'>
              {t('dontHaveAnAccount', "Don't have an account?")}{' '}
              <Link
                to='/sign-up'
                className='hover:text-primary font-medium underline underline-offset-4'
              >
                {t('signUp', 'Sign Up')}
              </Link>
            </p>
          </div>
        </CardContent>
        <CardFooter className='px-3 sm:px-6'>
          <LegalConsentFooter
            message={t(
              'byClickingSignInYouAgreeToOur',
              'By clicking sign in, you agree to our'
            )}
          />
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
