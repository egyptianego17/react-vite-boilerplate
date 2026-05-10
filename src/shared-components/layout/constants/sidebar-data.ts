import type { TFunction } from 'i18next'
import { Home } from 'lucide-react'
import { type SidebarData } from '../types'

/**
 * Boilerplate starter sidebar. Replace with your app's nav groups.
 *
 * Per-item `requiredRole` is checked against MembershipRole via
 * `useMembershipPermissions().hasMinimumRole`.
 * Per-item `requiredPermission` is checked against the boolean map returned
 * by `useNavPermissions()` (src/shared-components/layout/hooks/use-nav-permissions.ts).
 */
export function getSidebarData(t: TFunction): SidebarData {
  return {
    teams: [],
    navGroups: [
      {
        title: t('sidebarNav.app', 'App'),
        items: [
          {
            title: t('sidebarNav.home', 'Home'),
            url: '/',
            icon: Home,
          },
        ],
      },
    ],
  }
}
