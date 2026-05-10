import { createFileRoute, Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import {
  AlertTriangle,
  Ban,
  FileQuestion,
  Hash,
  Home,
  KeyRound,
  LockKeyhole,
  LogIn,
  MailCheck,
  ServerCrash,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  UserPlus,
  Wrench,
} from 'lucide-react'
import { Badge } from '@/shared-components/ui/badge'
import { Button } from '@/shared-components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared-components/ui/card'
import { useAuthStore } from '@/store/slices/authStore'

export const Route = createFileRoute('/_authenticated/')({
  component: HomePage,
})

type LucideIcon = typeof Home

type ExplorerCard = {
  icon: LucideIcon
  titleKey: string
  titleFallback: string
  descriptionKey: string
  descriptionFallback: string
  to: string
  search?: Record<string, string>
  params?: Record<string, string>
  hereTag?: boolean
}

function HomePage() {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.user)

  const authenticatedCards: ExplorerCard[] = [
    {
      icon: Home,
      titleKey: 'homeExplorer',
      titleFallback: 'Home / Explorer',
      descriptionKey: 'thisPageYouAreCurrentlyHere',
      descriptionFallback: 'This page — you are currently here.',
      to: '/',
      hereTag: true,
    },
    {
      icon: ShieldOff,
      titleKey: 'errorUnauthorized',
      titleFallback: 'Error: Unauthorized',
      descriptionKey: 'authenticatedLayoutVariantOfThe401Page',
      descriptionFallback: 'Authenticated-layout variant of the 401 page.',
      to: '/errors/$error',
      params: { error: 'unauthorized' },
    },
    {
      icon: ShieldAlert,
      titleKey: 'errorForbidden',
      titleFallback: 'Error: Forbidden',
      descriptionKey: 'authenticatedLayoutVariantOfThe403Page',
      descriptionFallback: 'Authenticated-layout variant of the 403 page.',
      to: '/errors/$error',
      params: { error: 'forbidden' },
    },
    {
      icon: FileQuestion,
      titleKey: 'errorNotFound',
      titleFallback: 'Error: Not Found',
      descriptionKey: 'authenticatedLayoutVariantOfThe404Page',
      descriptionFallback: 'Authenticated-layout variant of the 404 page.',
      to: '/errors/$error',
      params: { error: 'not-found' },
    },
    {
      icon: ServerCrash,
      titleKey: 'errorInternalServer',
      titleFallback: 'Error: Internal Server',
      descriptionKey: 'authenticatedLayoutVariantOfThe500Page',
      descriptionFallback: 'Authenticated-layout variant of the 500 page.',
      to: '/errors/$error',
      params: { error: 'internal-server-error' },
    },
    {
      icon: Wrench,
      titleKey: 'errorMaintenance',
      titleFallback: 'Error: Maintenance',
      descriptionKey: 'authenticatedLayoutVariantOfTheMaintenancePage',
      descriptionFallback:
        'Authenticated-layout variant of the maintenance page.',
      to: '/errors/$error',
      params: { error: 'maintenance-error' },
    },
  ]

  const authFlowCards: ExplorerCard[] = [
    {
      icon: LogIn,
      titleKey: 'signIn',
      titleFallback: 'Sign In',
      descriptionKey: 'emailAndPasswordLoginWithTurnstileAndGoogleSso',
      descriptionFallback:
        'Email + password login with Turnstile and Google SSO.',
      to: '/sign-in',
    },
    {
      icon: UserPlus,
      titleKey: 'signUp',
      titleFallback: 'Sign Up',
      descriptionKey: 'registrationFormWithPhoneTurnstileAndGoogleSso',
      descriptionFallback:
        'Registration form with phone, Turnstile, and Google SSO.',
      to: '/sign-up',
    },
    {
      icon: KeyRound,
      titleKey: 'forgotPassword',
      titleFallback: 'Forgot Password',
      descriptionKey: 'requestAPasswordResetLinkByEmail',
      descriptionFallback: 'Request a password reset link by email.',
      to: '/forgot-password',
    },
    {
      icon: LockKeyhole,
      titleKey: 'resetPassword',
      titleFallback: 'Reset Password',
      descriptionKey: 'enterTheCodeFromTheEmailAndSetANewPassword',
      descriptionFallback:
        'Enter the code from the email and set a new password.',
      to: '/reset-password',
      search: { hash: 'DEMO123456' },
    },
    {
      icon: MailCheck,
      titleKey: 'verifyEmail',
      titleFallback: 'Verify Email',
      descriptionKey: 'emailVerificationLandingPageAfterSignUp',
      descriptionFallback: 'Email verification landing page after sign-up.',
      to: '/verify-email',
      search: { email: 'demo@example.com' },
    },
    {
      icon: ShieldCheck,
      titleKey: 'verify2fa',
      titleFallback: 'Verify 2FA',
      descriptionKey: 'twoFactorAuthenticationChallengeScreen',
      descriptionFallback: 'Two-factor authentication challenge screen.',
      to: '/verify-2fa',
    },
    {
      icon: Hash,
      titleKey: 'otp',
      titleFallback: 'OTP',
      descriptionKey: 'oneTimePasswordEntryScreen',
      descriptionFallback: 'One-time password entry screen.',
      to: '/otp',
    },
  ]

  const publicErrorCards: ExplorerCard[] = [
    {
      icon: ShieldOff,
      titleKey: 'unauthorized401',
      titleFallback: '401 Unauthorized',
      descriptionKey: 'publicUnauthorizedErrorPage',
      descriptionFallback: 'Public unauthorized error page.',
      to: '/401',
    },
    {
      icon: Ban,
      titleKey: 'forbidden403',
      titleFallback: '403 Forbidden',
      descriptionKey: 'publicForbiddenErrorPage',
      descriptionFallback: 'Public forbidden error page.',
      to: '/403',
    },
    {
      icon: FileQuestion,
      titleKey: 'notFound404',
      titleFallback: '404 Not Found',
      descriptionKey: 'publicNotFoundErrorPage',
      descriptionFallback: 'Public not-found error page.',
      to: '/404',
    },
    {
      icon: ServerCrash,
      titleKey: 'serverError500',
      titleFallback: '500 Server Error',
      descriptionKey: 'publicInternalServerErrorPage',
      descriptionFallback: 'Public internal server error page.',
      to: '/500',
    },
    {
      icon: AlertTriangle,
      titleKey: 'serviceUnavailable503',
      titleFallback: '503 Service Unavailable',
      descriptionKey: 'publicServiceUnavailablePage',
      descriptionFallback: 'Public service unavailable page.',
      to: '/503',
    },
  ]

  return (
    <div className='space-y-8 p-6 md:p-8'>
      <header>
        <h1 className='text-3xl font-semibold'>
          Hello{user?.firstName ? `, ${user.firstName}` : ''} 👋
        </h1>
        <p className='text-muted-foreground mt-2'>
          {t(
            'exploreEveryPageInTheBoilerplate',
            'Explore every page in the boilerplate.'
          )}
        </p>
      </header>

      <ExplorerSection
        title={t('authenticated', 'Authenticated')}
        cards={authenticatedCards}
      />
      <ExplorerSection
        title={t('authenticationFlows', 'Authentication flows')}
        cards={authFlowCards}
      />
      <ExplorerSection
        title={t('publicErrorPages', 'Public error pages')}
        cards={publicErrorCards}
      />
    </div>
  )
}

type ExplorerSectionProps = {
  title: string
  cards: ExplorerCard[]
}

function ExplorerSection({ title, cards }: ExplorerSectionProps) {
  return (
    <section className='space-y-4'>
      <h2 className='text-xl font-semibold tracking-tight'>{title}</h2>
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {cards.map((card) => (
          <PageCard key={`${card.to}-${card.titleKey}`} card={card} />
        ))}
      </div>
    </section>
  )
}

type PageCardProps = {
  card: ExplorerCard
}

function PageCard({ card }: PageCardProps) {
  const { t } = useTranslation()
  const Icon = card.icon

  return (
    <Card className='h-full'>
      <CardHeader>
        <div className='flex items-center gap-3'>
          <div className='bg-muted text-foreground rounded-md p-2'>
            <Icon className='size-5' />
          </div>
          <CardTitle className='text-base'>
            {t(card.titleKey, card.titleFallback)}
          </CardTitle>
          {card.hereTag && (
            <Badge variant='secondary' className='ms-auto'>
              {t('youAreHere', 'You are here')}
            </Badge>
          )}
        </div>
        <CardDescription>
          {t(card.descriptionKey, card.descriptionFallback)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {card.hereTag ? (
          <Button variant='outline' size='sm' className='w-full' disabled>
            {t('open', 'Open')}
          </Button>
        ) : (
          <Button asChild variant='outline' size='sm' className='w-full'>
            <Link to={card.to} params={card.params} search={card.search}>
              {t('open', 'Open')}
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
