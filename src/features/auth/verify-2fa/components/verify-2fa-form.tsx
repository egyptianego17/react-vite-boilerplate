import { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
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
  InputOTPSlot,
  InputOTPSeparator,
} from '@/shared-components/ui/input-otp'
import { useAuthStore } from '@/store'
import { cn } from '@/utils'
import {
  verifyTwoFactorSchema,
  type VerifyTwoFactorRequest,
} from '@/validation-schemas'
import { Loader2, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'
import { useVerifyTwoFactor } from '@/features/auth/hooks'

type VerifyTwoFactorFormProps = React.HTMLAttributes<HTMLFormElement>

export function VerifyTwoFactorForm({
  className,
  ...props
}: VerifyTwoFactorFormProps) {
  const { t } = useTranslation()
  const [isLoading, setIsLoading] = useState(false)
  const tempToken = useAuthStore((state) => state.tempToken)
  const verifyMutation = useVerifyTwoFactor()
  const schema = useMemo(() => verifyTwoFactorSchema(t), [t])

  const form = useForm<VerifyTwoFactorRequest>({
    resolver: zodResolver(schema),
    defaultValues: { code: '' },
  })

  const code = form.watch('code')

  function onSubmit(data: VerifyTwoFactorRequest) {
    if (!tempToken) {
      toast.error(
        t(
          'sessionExpiredPleaseLoginAgain',
          'Session expired. Please login again.'
        )
      )
      return
    }

    setIsLoading(true)

    verifyMutation.mutate(
      {
        tempToken,
        code: data.code,
      },
      {
        onSuccess: () => {
          setIsLoading(false)
          /* Success handling is done in the hook */
        },
        onError: () => {
          setIsLoading(false)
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
          name='code'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='sr-only'>
                {t('authenticationCode', 'Authentication Code')}
              </FormLabel>
              <FormControl>
                <InputOTP
                  maxLength={6}
                  {...field}
                  containerClassName='justify-between sm:[&>[data-slot="input-otp-group"]>div]:w-12'
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          className='mt-2'
          disabled={code.length < 6 || isLoading}
          type='submit'
        >
          {isLoading ? <Loader2 className='animate-spin' /> : <ShieldCheck />}
          {t('verify', 'Verify')}
        </Button>

        <div className='text-center'>
          <p className='text-muted-foreground text-sm'>
            {t('lostYourDevice', 'Lost your device?')}{' '}
            <Link
              to='/sign-in'
              className='hover:text-primary underline underline-offset-4'
            >
              {t('backToLogin', 'Back to login')}
            </Link>
          </p>
        </div>
      </form>
    </Form>
  )
}
