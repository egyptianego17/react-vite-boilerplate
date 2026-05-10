import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

interface LegalConsentFooterProps {
  message: string
}

export function LegalConsentFooter({ message }: LegalConsentFooterProps) {
  const { t } = useTranslation()

  const handleComingSoon = () => {
    toast.info(t('comingSoon', 'Coming soon'))
  }

  return (
    <p className='text-muted-foreground px-2 text-center text-sm sm:px-8'>
      {message}{' '}
      <button
        type='button'
        onClick={handleComingSoon}
        className='hover:text-primary cursor-pointer underline underline-offset-4'
      >
        {t('termsOfService', 'Terms of Service')}
      </button>{' '}
      {t('and', 'and')}{' '}
      <button
        type='button'
        onClick={handleComingSoon}
        className='hover:text-primary cursor-pointer underline underline-offset-4'
      >
        {t('privacyPolicy', 'Privacy Policy')}
      </button>
      .
    </p>
  )
}
