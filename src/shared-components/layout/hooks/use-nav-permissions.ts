import { useAuthStore } from '@/store/slices/authStore'
import { MembershipRole } from '@/types'

/**
 * Returns boolean permission flags consumed by the sidebar navigation.
 *
 * Replace / extend these with your own logic as you build out your app's
 * permission model. The defaults gate sensitive screens to OWNER + ADMIN.
 */
export function useNavPermissions(): Record<string, boolean> {
  const user = useAuthStore((state) => state.user)
  const role = user?.membershipRole
  const isOwner = role === MembershipRole.OWNER
  const isAdmin = role === MembershipRole.ADMIN

  return {
    canManageTemplates: isOwner || isAdmin,
    canViewSustainability: isOwner || isAdmin,
  }
}
