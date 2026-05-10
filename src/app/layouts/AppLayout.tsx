import { type ReactNode } from 'react'
import {
  ThemeProvider,
  FontProvider,
  DirectionProvider,
  ErrorBoundary,
} from '@/app/providers'

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <DirectionProvider>
          <FontProvider>{children}</FontProvider>
        </DirectionProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
