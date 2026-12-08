import { withSentryConfig } from '@sentry/nextjs'

import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: __dirname,
}

export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  // Only upload source maps when explicitly building for prod (keeps local builds fast)
  silent: true,
  disableLogger: true,
  automaticVercelMonitors: false,
  // Suppress source map uploads when DSN is unset (local / CI without secrets)
  sourcemaps: {
    disable: !process.env.SENTRY_AUTH_TOKEN,
  },
})
