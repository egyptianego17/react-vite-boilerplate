import { Fragment, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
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
import { useAuthStore } from '@/store'
import { cn } from '@/utils'
import {
  VERIFY_EMAIL_HASH_LENGTH,
  verifyEmailSchema,
  type VerifyEmailFormValues,
} from '@/validation-schemas'
import { Loader2, MailCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { useResendVerification, useVerifyEmail } from '@/features/auth/hooks'

const HASH_GROUP_SIZE = 4

interface VerifyEmailFormProps extends React.HTMLAttributes<HTMLFormElement> {
  email?: string
}

export function VerifyEmailForm({
  className,
  email,
  ...props
}: VerifyEmailFormProps) {
  const { t } = useTranslation()
  const sessionId = useAuthStore((state) => state.sessionId)
  const verifyMutation = useVerifyEmail()
  const resendMutation = useResendVerification()
  const schema = useMemo(() => verifyEmailSchema(t), [t])

  const form = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { hash: '' },
  })

  const hash = form.watch('hash')

  function onSubmit(data: VerifyEmailFormValues) {
    if (!sessionId) {
      toast.error(
        t(
          'sessionExpiredPleaseSignInAgain',
          'Session expired. Please sign in again.'
        )
      )
      return
    }

    verifyMutation.mutate(
      { hash: data.hash, sessionId },
      {
        onError: () => {
          form.reset()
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
              <FormLabel className='sr-only'>
                {t('verificationCode', 'Verification Code')}
              </FormLabel>
              <FormControl>
                <InputOTP
                  maxLength={VERIFY_EMAIL_HASH_LENGTH}
                  value={field.value}
                  onChange={(value) => field.onChange(value.toUpperCase())}
                  pattern='^[A-Za-z0-9]+$'
                  containerClassName='justify-between sm:[&>[data-slot="input-otp-group"]>div]:w-9'
                >
                  {Array.from({
                    length: VERIFY_EMAIL_HASH_LENGTH / HASH_GROUP_SIZE,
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

        <Button
          className='mt-2'
          disabled={
            hash.length < VERIFY_EMAIL_HASH_LENGTH || verifyMutation.isPending
          }
          type='submit'
        >
          {verifyMutation.isPending ? (
            <Loader2 className='animate-spin' />
          ) : (
            <MailCheck />
          )}
          {t('verifyEmail', 'Verify Email')}
        </Button>

        {email && (
          <div className='text-center'>
            <p className='text-muted-foreground text-sm'>
              {t('didnapostReceiveTheCode', "Didn't receive the code?")}{' '}
              <button
                type='button'
                onClick={() => resendMutation.mutate(email)}
                disabled={resendMutation.isPending}
                className='hover:text-primary underline underline-offset-4 disabled:opacity-50'
              >
                {resendMutation.isPending
                  ? t('sending', 'Sending...')
                  : t('resendCode', 'Resend code')}
              </button>
            </p>
          </div>
        )}
      </form>
    </Form>
  )
}
