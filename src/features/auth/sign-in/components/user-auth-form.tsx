import { useRef, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@tanstack/react-router'
import {
  GoogleSignIn,
  PasswordInput,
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
import { loginSchema, type LoginRequest } from '@/validation-schemas'
import { Loader2, LogIn } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLogin } from '@/features/auth/hooks/useLogin'

export function UserAuthForm({
  className,
  ...props
}: React.HTMLAttributes<HTMLFormElement>) {
  const { t } = useTranslation()
  const turnstileRef = useRef<TurnstileFieldRef>(null)
  const loginMutation = useLogin()
  const schema = useMemo(() => loginSchema(t), [t])

  const form = useForm<LoginRequest>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      turnstileToken: import.meta.env.DEV ? 'dev-bypass-token' : '',
    },
  })

  const isSubmitDisabled =
    loginMutation.isPending || !form.watch('turnstileToken')

  function onSubmit(data: LoginRequest) {
    loginMutation.mutate(data, {
      onError: (error: unknown) => {
        turnstileRef.current?.reset()
        form.clearErrors('turnstileToken')

        if (isFormattedApiError(error) && error.response?.data) {
          const { data: responseData } = error.response

          if (responseData.errors && Array.isArray(responseData.errors)) {
            responseData.errors.forEach(
              (err: {
                property: string
                constraints: Record<string, string>
              }) => {
                if (err.property === 'email' || err.property === 'password') {
                  const errorMessage = Object.values(err.constraints)[0]
                  form.setError(err.property, { message: errorMessage })
                }
              }
            )
            return
          }

          if (responseData.message) {
            form.setError('root', { message: responseData.message })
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
            <FormItem className='relative'>
              <FormLabel className='text-foreground'>
                {t('password', 'Password')}
              </FormLabel>
              <FormControl>
                <PasswordInput placeholder='********' {...field} />
              </FormControl>
              <FormMessage />
              {form.formState.errors.root?.message && (
                <p className='text-destructive mt-1 text-sm font-medium'>
                  {form.formState.errors.root.message}
                </p>
              )}
              <Link
                to='/forgot-password'
                className='text-muted-foreground absolute end-0 -top-0.5 text-sm font-medium hover:opacity-75'
              >
                {t('forgotPassword2', 'Forgot password?')}
              </Link>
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
          {loginMutation.isPending ? (
            <Loader2 className='animate-spin' />
          ) : (
            <LogIn />
          )}
          {t('signIn2', 'Sign in')}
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

        <GoogleSignIn disabled={loginMutation.isPending} />
      </form>
    </Form>
  )
}
