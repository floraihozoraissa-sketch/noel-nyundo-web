'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useRevalidator, useRouteError } from 'react-router'
import { AlertCircle, Home, RefreshCw, Wifi, WifiOff } from 'lucide-react'
import { Button } from '../ui/Button'
import { PageContainer } from '../ui/PageContainer'

export type NetworkErrorType = 'network' | 'server' | 'optional'

interface NetworkErrorPageProps {
  type?: NetworkErrorType
  heading?: string
  description?: string
  retryLabel?: string
  homeLabel?: string
  onRetry?: () => void | Promise<void>
  showHomeLink?: boolean
  showMotto?: boolean
}

const DEFAULT_HEADING = "Oops! We lost connection."
const DEFAULT_DESCRIPTION =
  "It looks like we couldn't load this page. Your internet connection may be interrupted. Please check your connection and try again."

function classifyRouteError(error: unknown): NetworkErrorType | null {
  if (error instanceof Response) {
    const status = error.status
    if (status >= 500) return 'server'
    if (status === 404) return 'server'
    return 'server'
  }

  if (error instanceof Error) {
    const message = error.message.toLowerCase()
    if (
      message.includes('failed to fetch') ||
      message.includes('network') ||
      message.includes('net::') ||
      message.includes('aborted') ||
      message.includes('timed out') ||
      message.includes('timeout')
    ) {
      return 'network'
    }
    return 'server'
  }

  return null
}

export function NetworkErrorPage({
  type: typeProp = 'network',
  heading = DEFAULT_HEADING,
  description = DEFAULT_DESCRIPTION,
  retryLabel = 'Try Again',
  homeLabel = 'Return to Homepage',
  onRetry,
  showHomeLink = true,
  showMotto = true,
}: NetworkErrorPageProps) {
  const routeError = useRouteError()
  const { revalidate } = useRevalidator()

  const mounted = useRef(false)
  const [isOnline, setIsOnline] = useState<boolean | undefined>(undefined)

  const errorTypeFromRoute = routeError
    ? classifyRouteError(routeError)
    : null
  const type = errorTypeFromRoute ?? typeProp

  const handleRetry = useCallback(() => {
    if (onRetry) {
      void onRetry()
      return
    }
    void revalidate().catch(() => {
      window.location.reload()
    })
  }, [onRetry, revalidate])

  useEffect(() => {
    mounted.current = true
    setIsOnline(navigator.onLine)

    const handleOnline = () => {
      setIsOnline(true)
      if (onRetry) {
        void onRetry()
      } else {
        void revalidate().catch(() => {
          window.location.reload()
        })
      }
    }
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      mounted.current = false
    }
  }, [onRetry, revalidate])

  const isNetworkError = type === 'network'

  return (
    <div
      className="bg-school-navy text-white min-h-screen flex items-center justify-center px-6 sm:px-4"
      role="alert"
      aria-labelledby="error-heading"
    >
      <PageContainer className="max-w-sm w-full">
        <div className="mx-auto text-center space-y-6">
          <div
            className={`mx-auto flex size-16 items-center justify-center rounded-full ${
              isNetworkError
                ? 'bg-school-gold/10 text-school-gold'
                : 'bg-red-500/10 text-red-400'
            }`}
            aria-hidden="true"
          >
            {isNetworkError ? (
              <WifiOff size="48" />
            ) : (
              <AlertCircle size="48" />
            )}
          </div>

          <h2 id="error-heading" className="font-poppins text-3xl font-bold text-white leading-tight">
            {heading}
          </h2>

          <p className="font-inter text-white/80 text-base leading-relaxed">
            {description}
          </p>

          {isNetworkError && isOnline === false && (
            <p className="font-inter text-sm text-school-gold/90 flex items-center justify-center gap-2">
              <Wifi size="14" className="text-school-gold" aria-hidden="true" />
              You appear to be offline. We will retry when your connection returns.
            </p>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={handleRetry}
              className="w-full sm:w-auto px-8"
            >
              <RefreshCw className="size-5 mr-2" aria-hidden="true" />
              {retryLabel}
            </Button>

            {showHomeLink && (
              <Link
                to="/"
                className="w-full sm:w-auto px-8 py-3.5 text-base font-poppins font-semibold text-white border border-white/20 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold text-center"
              >
                <Home className="size-5 mr-2" aria-hidden="true" />
                {homeLabel}
              </Link>
            )}
          </div>

          {showMotto && (
            <p className="mt-12 font-poppins text-xs uppercase tracking-widest text-white/40">
              FAITH • EXCELLENCE • PATRIOTISM
            </p>
          )}
        </div>
      </PageContainer>
    </div>
  )
}

