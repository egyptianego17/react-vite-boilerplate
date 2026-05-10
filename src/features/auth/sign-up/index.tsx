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
import { SignUpForm } from './components/sign-up-form'

export function SignUp() {
  const { t } = useTranslation()
  return (
    <AuthLayout>
      <Card className='mx-2 w-full gap-4 sm:mx-0'>
        <CardHeader className='px-3 sm:px-6'>
          <CardTitle className='text-lg tracking-tight'>
            {t('createAnAccount', 'Create an account')}
          </CardTitle>
          <CardDescription>
            {t(
              'enterYourEmailAndPasswordToCreateAnAccount',
              'Enter your email and password to create an account.'
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className='px-3 sm:px-6'>
          <SignUpForm />
          <div className='mt-4 text-center'>
            <p className='text-muted-foreground text-sm'>
              {t('alreadyHaveAnAccount', 'Already have an account?')}{' '}
              <Link
                to='/sign-in'
                className='hover:text-primary font-medium underline underline-offset-4'
              >
                {t('signIn', 'Sign In')}
              </Link>
            </p>
          </div>
        </CardContent>
        <CardFooter className='px-3 sm:px-6'>
          <LegalConsentFooter
            message={t(
              'byCreatingAnAccountYouAgreeToOur',
              'By creating an account, you agree to our'
            )}
          />
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
