import type { ReactNode } from 'react'
import { useMembershipPermissions } from '@/shared-hooks'
import type { MembershipRole } from '@/types'

interface RequireRoleProps {
  role: MembershipRole
  children: ReactNode
  fallback?: ReactNode
}

export function RequireRole({
  role,
  children,
  fallback = null,
}: RequireRoleProps) {
  const { hasMinimumRole } = useMembershipPermissions()

  if (!hasMinimumRole(role)) {
    return <>{fallback}</>
  }

  return <>{children}</>
}
