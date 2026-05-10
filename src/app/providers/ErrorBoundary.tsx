import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/shared-components/ui/button'
import i18next from 'i18next'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error('Uncaught error:', error, errorInfo)

    // You can log to error reporting service here
    if (import.meta.env.PROD) {
      // Sentry.captureException(error, {
      //   contexts: { errorInfo }
      // })
    }
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: undefined })
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className='bg-background flex min-h-screen items-center justify-center'>
          <div className='mx-auto max-w-md text-center'>
            <h1 className='text-foreground mb-4 text-2xl font-bold'>
              {i18next.t('somethingWentWrong', 'Something went wrong')}
            </h1>
            <p className='text-muted-foreground mb-6'>
              {i18next.t(
                'weApologizeForTheInconvenienceAnUnexpectedErrorHasOccurred',
                'We apologize for the inconvenience. An unexpected error has\n              occurred.'
              )}
            </p>
            {import.meta.env.DEV && this.state.error && (
              <details className='mb-6 text-left'>
                <summary className='cursor-pointer text-sm font-medium'>
                  {i18next.t('errorDetails', 'Error details')}
                </summary>
                <pre className='bg-muted mt-2 overflow-auto rounded p-4 text-xs'>
                  {this.state.error.message}
                  {'\n'}
                  {this.state.error.stack}
                </pre>
              </details>
            )}
            <div className='flex justify-center gap-4'>
              <Button onClick={this.handleReset}>
                {i18next.t('tryAgain', 'Try again')}
              </Button>
              <Button
                variant='outline'
                onClick={() => window.location.reload()}
              >
                {i18next.t('reloadPage', 'Reload page')}
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
