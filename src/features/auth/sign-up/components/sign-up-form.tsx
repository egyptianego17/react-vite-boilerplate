import { useRef, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import {
  GoogleSignIn,
  PasswordInput,
  PhoneInput,
  TurnstileField,
  type TurnstileFieldRef,
} from '@/shared-components'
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
import { isFormattedApiError } from '@/types'
import { cn } from '@/utils'
import { registerSchema, type RegisterRequest } from '@/validation-schemas'
import { Loader2, UserPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useRegister } from '@/features/auth/hooks'

export function SignUpForm({
  className,
  ...props
}: React.HTMLAttributes<HTMLFormElement>) {
  const { t } = useTranslation()
  const turnstileRef = useRef<TurnstileFieldRef>(null)
  const registerMutation = useRegister()
  const navigate = useNavigate()
  const schema = useMemo(() => registerSchema(t), [t])

  const form = useForm<RegisterRequest>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      phone: '',
      turnstileToken: import.meta.env.DEV ? 'dev-bypass-token' : '',
    },
  })

  const isSubmitDisabled =
    registerMutation.isPending || !form.watch('turnstileToken')

  function onSubmit(data: RegisterRequest) {
    registerMutation.mutate(data, {
      onSuccess: (_response, variables) => {
        form.reset()
        turnstileRef.current?.reset()
        navigate({
          to: '/verify-email',
          search: { email: variables.email },
          replace: true,
        })
      },
      onError: (error: unknown) => {
        turnstileRef.current?.reset()
        form.setValue('turnstileToken', '')

        if (isFormattedApiError(error) && error.response?.data?.errors) {
          const fieldNames = [
            'firstName',
            'lastName',
            'email',
            'password',
            'phone',
          ] as const
          type FieldName = (typeof fieldNames)[number]

          for (const { property, constraints } of error.response.data.errors) {
            if (fieldNames.includes(property as FieldName)) {
              const message = Object.values(constraints)[0]
              if (message) {
                form.setError(property as FieldName, { message })
              }
            }
          }
        }
      },
    })
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn('grid gap-3', className)}
        {...props}
      >
        <FormField
          control={form.control}
          name='firstName'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('firstName', 'First Name')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={t('firstNamePlaceholder', 'John')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='lastName'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('lastName', 'Last Name')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={t('lastNamePlaceholder', 'Doe')}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('email', 'Email')}
              </FormLabel>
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
        <FormField
          control={form.control}
          name='password'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('password', 'Password')}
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
          name='phone'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground'>
                {t('phone', 'Phone')}
              </FormLabel>
              <FormControl>
                <PhoneInput
                  placeholder={t('enterPhoneNumber', 'Enter phone number')}
                  value={field.value}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='turnstileToken'
          render={({ field }) => (
            <TurnstileField
              ref={turnstileRef}
              value={field.value}
              onChange={field.onChange}
              onError={() => field.onChange('')}
              onExpire={() => field.onChange('')}
            />
          )}
        />

        <Button className='mt-2' disabled={isSubmitDisabled}>
          {registerMutation.isPending ? (
            <Loader2 className='animate-spin' />
          ) : (
            <UserPlus />
          )}
          {t('createAccount', 'Create Account')}
        </Button>

        <div className='relative my-2'>
          <div className='absolute inset-0 flex items-center'>
            <span className='w-full border-t' />
          </div>
          <div className='relative flex justify-center text-xs uppercase'>
            <span className='bg-background text-muted-foreground px-2'>
              {t('orContinueWith', 'Or continue with')}
            </span>
          </div>
        </div>

        <GoogleSignIn disabled={registerMutation.isPending} />
      </form>
    </Form>
  )
}
