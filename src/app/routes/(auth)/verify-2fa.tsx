import { createFileRoute } from '@tanstack/react-router'
import { VerifyTwoFactor } from '@/features/auth/verify-2fa'

export const Route = createFileRoute('/(auth)/verify-2fa')({
  component: VerifyTwoFactor,
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => {
    return {
      redirect: (search.redirect as string) || undefined,
    }
  },
})
