import { Fragment, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { PasswordInput } from '@/shared-components'
import { Button } from '@/shared-components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared-components/ui/form'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/shared-components/ui/input-otp'
import { cn } from '@/utils'
import {
  RESET_PASSWORD_HASH_LENGTH,
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '@/validation-schemas'
import { Loader2, Lock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useResetPassword } from '@/features/auth/hooks'

const HASH_GROUP_SIZE = 4

interface ResetPasswordFormProps extends React.HTMLAttributes<HTMLFormElement> {
  hash?: string
}

export function ResetPasswordForm({
  hash,
  className,
  ...props
}: ResetPasswordFormProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const resetMutation = useResetPassword()
  const schema = useMemo(() => resetPasswordSchema(t), [t])

  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      hash: hash || '',
      password: '',
      confirmPassword: '',
    },
  })

  const hashValue = form.watch('hash')

  function onSubmit(data: ResetPasswordFormValues) {
    setIsLoading(true)

    resetMutation.mutate(
      {
        hash: data.hash,
        password: data.password,
      },
      {
        onSuccess: () => {
          setIsLoading(false)
          navigate({ to: '/sign-in', replace: true })
        },
        onError: () => {
          setIsLoading(false)
        },
      }
    )
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn('grid gap-4', className)}
        {...props}
      >
        <FormField
          control={form.control}
          name='hash'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('resetCode', 'Reset Code')}
              </FormLabel>
              <FormControl>
                <InputOTP
                  maxLength={RESET_PASSWORD_HASH_LENGTH}
                  value={field.value}
                  onChange={(value) => field.onChange(value.toUpperCase())}
                  pattern='^[A-Za-z0-9]+$'
                  containerClassName='justify-between sm:[&>[data-slot="input-otp-group"]>div]:w-9'
                >
                  {Array.from({
                    length: RESET_PASSWORD_HASH_LENGTH / HASH_GROUP_SIZE,
                  }).map((_, groupIndex) => (
                    <Fragment key={groupIndex}>
                      {groupIndex > 0 && <InputOTPSeparator />}
                      <InputOTPGroup>
                        {Array.from({ length: HASH_GROUP_SIZE }).map(
                          (__, slotIndex) => (
                            <InputOTPSlot
                              key={slotIndex}
                              index={groupIndex * HASH_GROUP_SIZE + slotIndex}
                            />
                          )
                        )}
                      </InputOTPGroup>
                    </Fragment>
                  ))}
                </InputOTP>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='password'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('newPassword', 'New Password')}
              </FormLabel>
              <FormControl>
                <PasswordInput placeholder='********' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='confirmPassword'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('confirmPassword', 'Confirm Password')}
              </FormLabel>
              <FormControl>
                <PasswordInput placeholder='********' {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          className='mt-2'
          disabled={hashValue.length < RESET_PASSWORD_HASH_LENGTH || isLoading}
          type='submit'
        >
          {isLoading ? <Loader2 className='animate-spin' /> : <Lock />}
          {t('resetPassword', 'Reset Password')}
        </Button>
      </form>
    </Form>
  )
}
