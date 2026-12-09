import type { Instrumentation } from 'next'

export const onRequestError: Instrumentation.onRequestError = async (...args) => {
  const [Sentry] = await Promise.all([import('@sentry/nextjs'), import('./sentry.server.config')])
  Sentry.captureRequestError(...args)
  await Sentry.flush(2000)
}
