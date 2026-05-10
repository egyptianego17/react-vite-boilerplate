import { z } from 'zod'
import { createFileRoute /*, redirect */ } from '@tanstack/react-router'
// EXPLORATION MODE: import { useAuthStore } from '@/store/slices/authStore'
import { SignIn } from '@/features/auth/sign-in'

const searchSchema = z.object({
  redirect: z.string().optional(),
})

export const Route = createFileRoute('/(auth)/sign-in')({
  // EXPLORATION MODE: beforeLoad: () => {
  // EXPLORATION MODE:   const { accessToken, user, isTokenExpired } = useAuthStore.getState()
  // EXPLORATION MODE:   const isAuthenticated = accessToken && user && !isTokenExpired()
  // EXPLORATION MODE:
  // EXPLORATION MODE:   if (isAuthenticated) {
  // EXPLORATION MODE:     throw redirect({
  // EXPLORATION MODE:       to: '/',
  // EXPLORATION MODE:       replace: true,
  // EXPLORATION MODE:     })
  // EXPLORATION MODE:   }
  // EXPLORATION MODE: },
  component: SignIn,
  validateSearch: searchSchema,
})
