import { ConfirmDialog } from '@/shared-components/confirm-dialog'
import { useTranslation } from 'react-i18next'
import { useLogout } from '@/features/auth/hooks/useLogout'

interface SignOutDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
  const { t } = useTranslation()
  const logoutMutation = useLogout()

  const handleSignOut = () => {
    logoutMutation.mutate()
    onOpenChange(false) // Close the dialog
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('signOut', 'Sign out')}
      desc={t(
        'areYouSureYouWantToSignOutYouWillNeedToSignInAgainToAccessYourAccount',
        'Are you sure you want to sign out? You will need to sign in again to access your account.'
      )}
      confirmText={t('signOut', 'Sign out')}
      handleConfirm={handleSignOut}
      className='sm:max-w-sm'
      disabled={logoutMutation.isPending}
    />
  )
}
