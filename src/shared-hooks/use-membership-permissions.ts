import { useAuthStore } from '@/store/slices/authStore'
import { MembershipRole } from '@/types'

/**
 * Hierarchy used by `hasMinimumRole`. Higher index = higher privilege.
 * Adjust to match your domain.
 */
const ROLE_RANK: Record<MembershipRole, number> = {
  [MembershipRole.OPERATOR]: 0,
  [MembershipRole.LEAD]: 1,
  [MembershipRole.MANAGER]: 2,
  [MembershipRole.ADMIN]: 3,
  [MembershipRole.OWNER]: 4,
}

/**
 * Generic role checks driven by `user.membershipRole`.
 *
 * Returned flags:
 *   isOwner / isAdmin / isManager / isLead / isOperator
 *   hasMinimumRole(role) — true if user's role rank ≥ given role rank
 */
export function useMembershipPermissions() {
  const role = useAuthStore((state) => state.user?.membershipRole)

  const hasMinimumRole = (min: MembershipRole) =>
    role != null && ROLE_RANK[role] >= ROLE_RANK[min]

  return {
    role,
    isOwner: role === MembershipRole.OWNER,
    isAdmin: role === MembershipRole.ADMIN,
    isManager: role === MembershipRole.MANAGER,
    isLead: role === MembershipRole.LEAD,
    isOperator: role === MembershipRole.OPERATOR,
    hasMinimumRole,
  }
}
