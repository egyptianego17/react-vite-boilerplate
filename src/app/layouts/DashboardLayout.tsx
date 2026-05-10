import { type ReactNode } from 'react'
import { Header } from '@/shared-components/layout/header'
import { Main } from '@/shared-components/layout/main'

type DashboardLayoutProps = {
  children: ReactNode
  header?: ReactNode
}

export function DashboardLayout({ children, header }: DashboardLayoutProps) {
  return (
    <>
      <Header>{header}</Header>
      <Main>{children}</Main>
    </>
  )
}
