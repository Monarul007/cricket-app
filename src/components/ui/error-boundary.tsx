'use client'

import React from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { GlassCard } from './glass-card'
import { GlassButton } from './glass-button'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ComponentType<{ error?: Error; retry: () => void }>
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  retry = () => {
    this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback
      return <FallbackComponent error={this.state.error} retry={this.retry} />
    }

    return this.props.children
  }
}

interface ErrorFallbackProps {
  error?: Error
  retry: () => void
}

function DefaultErrorFallback({ error, retry }: ErrorFallbackProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <GlassCard className="max-w-md w-full text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-white" />
        </div>
        
        <h2 className="text-xl font-bold text-white mb-2">
          Something went wrong
        </h2>
        
        <p className="text-white/70 mb-6">
          We encountered an unexpected error. Please try refreshing the page or contact support if the problem persists.
        </p>
        
        {process.env.NODE_ENV === 'development' && error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-left">
            <p className="text-red-400 text-sm font-mono">
              {error.message}
            </p>
          </div>
        )}
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <GlassButton onClick={retry} variant="primary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </GlassButton>
          
          <GlassButton 
            onClick={() => window.location.href = '/'} 
            variant="secondary"
          >
            Go Home
          </GlassButton>
        </div>
      </GlassCard>
    </div>
  )
}

// Hook for functional components
export function useErrorBoundary() {
  const [error, setError] = React.useState<Error | null>(null)

  const resetError = React.useCallback(() => {
    setError(null)
  }, [])

  const captureError = React.useCallback((error: Error) => {
    setError(error)
  }, [])

  React.useEffect(() => {
    if (error) {
      throw error
    }
  }, [error])

  return { captureError, resetError }
}

// Specific error fallbacks for different components
export function LiveScoreErrorFallback({ retry }: { retry: () => void }) {
  return (
    <GlassCard className="text-center p-8">
      <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-white mb-2">
        Failed to load live scores
      </h3>
      <p className="text-white/70 mb-4">
        Unable to fetch the latest match data. Please check your connection and try again.
      </p>
      <GlassButton onClick={retry} variant="primary" size="sm">
        <RefreshCw className="w-4 h-4 mr-2" />
        Retry
      </GlassButton>
    </GlassCard>
  )
}

export function RankingsErrorFallback({ retry }: { retry: () => void }) {
  return (
    <GlassCard className="text-center p-8">
      <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-white mb-2">
        Failed to load rankings
      </h3>
      <p className="text-white/70 mb-4">
        Unable to fetch the latest ranking data. Please try again.
      </p>
      <GlassButton onClick={retry} variant="primary" size="sm">
        <RefreshCw className="w-4 h-4 mr-2" />
        Retry
      </GlassButton>
    </GlassCard>
  )
}

export function NewsErrorFallback({ retry }: { retry: () => void }) {
  return (
    <GlassCard className="text-center p-8">
      <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-white mb-2">
        Failed to load news
      </h3>
      <p className="text-white/70 mb-4">
        Unable to fetch the latest news articles. Please try again.
      </p>
      <GlassButton onClick={retry} variant="primary" size="sm">
        <RefreshCw className="w-4 h-4 mr-2" />
        Retry
      </GlassButton>
    </GlassCard>
  )
}

