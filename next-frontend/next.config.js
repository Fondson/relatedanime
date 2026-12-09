import { withSentryConfig } from '@sentry/nextjs'

const SENTRY_DSN = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.myanimelist.net' },
      { protocol: 'https', hostname: 'myanimelist.net' },
    ],
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
}

export default SENTRY_DSN != null
  ? withSentryConfig(nextConfig, {
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      silent: true,
      tunnelRoute: '/sentry-tunnel',
      sourcemaps: { deleteSourcemapsAfterUpload: true },
    })
  : nextConfig
