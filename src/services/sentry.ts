import * as Sentry from '@sentry/react-native'
import { env, isProduction } from '../config/env'

let isInitialized = false

export function initSentry(): void {
  if (isInitialized || !env.sentryDsn) return

  Sentry.init({
    dsn: env.sentryDsn,
    enabled: isProduction,
    tracesSampleRate: 0.2,
    attachScreenshot: true,
    attachViewHierarchy: true,
  })

  isInitialized = true
}

export function captureException(error: Error, context?: Record<string, unknown>): void {
  if (context) {
    Sentry.withScope((scope) => {
      scope.setExtras(context)
      Sentry.captureException(error)
    })
  } else {
    Sentry.captureException(error)
  }
}

export function setUser(id: string | null): void {
  if (id) {
    Sentry.setUser({ id })
  } else {
    Sentry.setUser(null)
  }
}

export { Sentry }
