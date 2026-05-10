import { Button } from '@/shared-components/ui/button'
import { useTranslation } from 'react-i18next'

export function MaintenanceError() {
  const { t } = useTranslation()
  return (
    <div className='h-svh'>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        <h1 className='text-[7rem] leading-tight font-bold'>503</h1>
        <span className='font-medium'>
          {t('websiteIsUnderMaintenance', 'Website is under maintenance!')}
        </span>
        <p className='text-muted-foreground text-center'>
          {t(
            'theSiteIsNotAvailableAtTheMoment',
            'The site is not available at the moment.'
          )}
          <br />
          {t('wellBeBackOnlineShortly', "We'll be back online shortly.")}
        </p>
        <div className='mt-6 flex gap-4'>
          <Button variant='outline'>{t('learnMore', 'Learn more')}</Button>
        </div>
      </div>
    </div>
  )
}
