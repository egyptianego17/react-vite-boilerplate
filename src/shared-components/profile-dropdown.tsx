import { useTranslation } from 'react-i18next'
import { SignOutDialog } from '@/shared-components/sign-out-dialog'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/shared-components/ui/avatar'
import { Button } from '@/shared-components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/shared-components/ui/dropdown-menu'
import { useDialogState } from '@/shared-hooks'
import { useAuthStore } from '@/store/slices/authStore'
import { getInitials } from '@/utils'
import { getAvatarThumbnailUrl } from '@/utils/image-url'

export function ProfileDropdown() {
  const { t } = useTranslation()
  const [open, setOpen] = useDialogState()
  const user = useAuthStore((state) => state.user)

  const fullName = user
    ? t('firstnameLastname', '{{firstName}} {{lastName}}', {
        firstName: user.firstName,
        lastName: user.lastName,
      }).trim()
    : 'User'

  if (!user) {
    return null
  }

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className='relative h-8 w-8 rounded-full'>
            <Avatar className='h-8 w-8'>
              <AvatarImage
                src={getAvatarThumbnailUrl(user.avatar)}
                alt={t('fullname', '@{{fullName}}', { fullName })}
              />
              <AvatarFallback>
                {getInitials(user.firstName, user.lastName)}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-56' align='end' forceMount>
          <DropdownMenuLabel className='font-normal'>
            <div className='flex flex-col gap-1.5'>
              <p className='text-sm leading-none font-medium'>{fullName}</p>
              <p className='text-muted-foreground text-xs leading-none'>
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setOpen(true)}>
            {t('signOut', 'Sign out')}
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <SignOutDialog open={!!open} onOpenChange={setOpen} />
    </>
  )
}
