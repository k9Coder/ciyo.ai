import { z } from 'zod'

const DEFAULT_APP_URL = 'https://pretzel-console.mykka.ai'

// Vercel CLI replaces variables marked "Sensitive" with "[SENSITIVE]" during `vercel pull`.
// Public NEXT_PUBLIC_* vars must never be marked Sensitive — fail fast at build time rather
// than shipping broken links or crashing client analytics.
function isMaskedPlaceholder(v: string): boolean {
  return /^\[.*\]$/.test(v.trim())
}

// The console origin is used in absolute links. A value without a scheme (e.g. "pretzel-console.mykka.ai")
// would resolve as a path on this site, so add https:// when it is missing.
export function withScheme(url: string): string {
  const v = url.trim().replace(/\/+$/, '')
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : `https://${v}`
}

function emptyToUndefined(v: unknown): unknown {
  if (typeof v !== 'string') return v
  const trimmed = v.trim()
  return trimmed === '' ? undefined : trimmed
}

function isValidHttpOrigin(url: string): boolean {
  try {
    const parsed = new URL(url)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false
    const host = parsed.hostname
    if (!host || !/^[a-z0-9.-]+$/i.test(host)) return false
    return host === 'localhost' || host.includes('.')
  } catch {
    return false
  }
}

const optionalTrimmed = z.preprocess(emptyToUndefined, z.string().optional())

const appUrlSchema = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .default(DEFAULT_APP_URL)
    .refine((v) => !isMaskedPlaceholder(v), {
      message:
        'NEXT_PUBLIC_APP_URL is a masked placeholder (e.g. [SENSITIVE]). Unmark NEXT_PUBLIC_* variables as Sensitive in Vercel.',
    })
    .transform(withScheme)
    .refine(isValidHttpOrigin, {
      message: 'NEXT_PUBLIC_APP_URL must be a valid http(s) origin (e.g. https://pretzel-console.mykka.ai).',
    }),
)

const logRocketIdSchema = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .regex(/^[a-z0-9_-]+\/[a-z0-9_-]+$/i, {
      message:
        'NEXT_PUBLIC_LOGROCKET_ID must match "<org>/<app>" (and must not be marked Sensitive in Vercel).',
    })
    .optional(),
)

const gaMeasurementIdSchema = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .regex(/^G-[A-Z0-9]+$/i, {
      message: 'NEXT_PUBLIC_GA_MEASUREMENT_ID must match "G-XXXXXXXXXX".',
    })
    .optional(),
)

const metaPixelIdSchema = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .regex(/^\d+$/, {
      message: 'NEXT_PUBLIC_META_PIXEL_ID must be a numeric Meta Pixel ID.',
    })
    .optional(),
)

const sentryDsnSchema = z.preprocess(
  emptyToUndefined,
  z
    .string()
    .refine((v) => !isMaskedPlaceholder(v) && isValidHttpOrigin(v), {
      message: 'NEXT_PUBLIC_SENTRY_DSN must be a valid http(s) URL (not a masked placeholder).',
    })
    .optional(),
)

const schema = z.object({
  NEXT_PUBLIC_API_BASE: optionalTrimmed,
  NEXT_PUBLIC_APP_URL: appUrlSchema,
  NEXT_PUBLIC_ENV: optionalTrimmed,
  NEXT_PUBLIC_PILOT_MODE: optionalTrimmed,
  NEXT_PUBLIC_LOGROCKET_ID: logRocketIdSchema,
  NEXT_PUBLIC_SENTRY_DSN: sentryDsnSchema,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: gaMeasurementIdSchema,
  NEXT_PUBLIC_DESKTOP_DOWNLOADS: optionalTrimmed,
  NEXT_PUBLIC_META_PIXEL_ID: metaPixelIdSchema,
  NEXT_PUBLIC_SHOW_PRETZEL: optionalTrimmed,
})

export type RawEnv = Record<string, string | undefined>

export function parseEnv(raw: RawEnv) {
  const parsed = schema.safeParse({
    NEXT_PUBLIC_API_BASE: raw.NEXT_PUBLIC_API_BASE,
    NEXT_PUBLIC_APP_URL: raw.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_ENV: raw.NEXT_PUBLIC_ENV,
    NEXT_PUBLIC_PILOT_MODE: raw.NEXT_PUBLIC_PILOT_MODE,
    NEXT_PUBLIC_LOGROCKET_ID: raw.NEXT_PUBLIC_LOGROCKET_ID,
    NEXT_PUBLIC_SENTRY_DSN: raw.NEXT_PUBLIC_SENTRY_DSN,
    NEXT_PUBLIC_GA_MEASUREMENT_ID: raw.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    NEXT_PUBLIC_DESKTOP_DOWNLOADS: raw.NEXT_PUBLIC_DESKTOP_DOWNLOADS,
    NEXT_PUBLIC_META_PIXEL_ID: raw.NEXT_PUBLIC_META_PIXEL_ID,
    NEXT_PUBLIC_SHOW_PRETZEL: raw.NEXT_PUBLIC_SHOW_PRETZEL,
  })

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('; ')
    throw new Error(`Invalid mykka-web environment configuration — ${details}`)
  }

  return parsed.data
}

// Next.js inlines NEXT_PUBLIC_* at build time — every var MUST be referenced
// literally (never via a dynamic key), or the value will be undefined in the bundle.
export const env = parseEnv({
  NEXT_PUBLIC_API_BASE: process.env.NEXT_PUBLIC_API_BASE,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV,
  NEXT_PUBLIC_PILOT_MODE: process.env.NEXT_PUBLIC_PILOT_MODE,
  NEXT_PUBLIC_LOGROCKET_ID: process.env.NEXT_PUBLIC_LOGROCKET_ID,
  NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  NEXT_PUBLIC_DESKTOP_DOWNLOADS: process.env.NEXT_PUBLIC_DESKTOP_DOWNLOADS,
  NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  NEXT_PUBLIC_SHOW_PRETZEL: process.env.NEXT_PUBLIC_SHOW_PRETZEL,
})
