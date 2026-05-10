import { useNavigate, useRouter } from '@tanstack/react-router'
import { Button } from '@/shared-components/ui/button'
import { useTranslation } from 'react-i18next'

export function ForbiddenError() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { history } = useRouter()
  return (
    <div className='h-svh'>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        <h1 className='text-[7rem] leading-tight font-bold'>403</h1>
        <span className='font-medium'>
          {t('accessForbidden', 'Access Forbidden')}
        </span>
        <p className='text-muted-foreground text-center'>
          {t(
            'youDontHaveNecessaryPermission',
            "You don't have necessary permission"
          )}
          <br />
          {t('toViewThisResource', 'to view this resource.')}
        </p>
        <div className='mt-6 flex gap-4'>
          <Button variant='outline' onClick={() => history.go(-1)}>
            {t('goBack', 'Go Back')}
          </Button>
          <Button onClick={() => navigate({ to: '/' })}>
            {t('backToHome', 'Back to Home')}
          </Button>
        </div>
      </div>
    </div>
  )
}
