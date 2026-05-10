import { createFileRoute /*, redirect */ } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/app/layouts'
// EXPLORATION MODE: import { useAuthStore } from '@/store/slices/authStore'

export const Route = createFileRoute('/_authenticated')({
  // EXPLORATION MODE: beforeLoad: ({ location }) => {
  // EXPLORATION MODE:   const { accessToken, user } = useAuthStore.getState()
  // EXPLORATION MODE:
  // EXPLORATION MODE:   if (!accessToken || !user) {
  // EXPLORATION MODE:     throw redirect({
  // EXPLORATION MODE:       to: '/sign-in',
  // EXPLORATION MODE:       search: {
  // EXPLORATION MODE:         redirect: location.href,
  // EXPLORATION MODE:       },
  // EXPLORATION MODE:     })
  // EXPLORATION MODE:   }
  // EXPLORATION MODE: },
  component: AuthenticatedLayout,
})
