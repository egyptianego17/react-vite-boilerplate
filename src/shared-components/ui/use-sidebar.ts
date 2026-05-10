import { useContext } from 'react'
import { SidebarContext, type SidebarContextProps } from './sidebar-context'

export function useSidebar(): SidebarContextProps {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider.')
  }
  return context
}
