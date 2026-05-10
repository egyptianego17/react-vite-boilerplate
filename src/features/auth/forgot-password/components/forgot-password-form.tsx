import { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/shared-components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared-components/ui/form'
import { Input } from '@/shared-components/ui/input'
import { cn } from '@/utils'
import {
  forgotPasswordSchema,
  type ForgotPasswordRequest,
} from '@/validation-schemas'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword'

export function ForgotPasswordForm({
  className,
  ...props
}: React.HTMLAttributes<HTMLFormElement>) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const forgotPasswordMutation = useForgotPassword()
  const schema = useMemo(() => forgotPasswordSchema(t), [t])

  const form = useForm<ForgotPasswordRequest>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  })

  function onSubmit(data: ForgotPasswordRequest) {
    setIsLoading(true)

    forgotPasswordMutation.mutate(data, {
      onSuccess: () => {
        setIsLoading(false)
        form.reset()
        navigate({ to: '/reset-password' })
      },
      onError: () => {
        setIsLoading(false)
      },
    })
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn('grid gap-2', className)}
        {...props}
      >
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('email', 'Email')}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t('emailPlaceholder', 'user@example.com')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className='mt-2' disabled={isLoading}>
          {t('continue', 'Continue')}
          {isLoading ? <Loader2 className='animate-spin' /> : <ArrowRight />}
        </Button>
      </form>
    </Form>
  )
}
