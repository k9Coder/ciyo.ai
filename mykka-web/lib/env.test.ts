import { afterEach, describe, expect, it, vi } from 'vitest'
import { parseEnv, withScheme } from './env'

describe('env', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.resetModules()
  })

  it('defaults NEXT_PUBLIC_APP_URL to the production app origin when unset', async () => {
    vi.stubEnv('NEXT_PUBLIC_APP_URL', undefined)
    const { env } = await import('./env')
    expect(env.NEXT_PUBLIC_APP_URL).toBe('https://pretzel-console.mykka.ai')
  })

  it('uses the provided NEXT_PUBLIC_APP_URL when set', async () => {
    vi.stubEnv('NEXT_PUBLIC_APP_URL', 'http://localhost:5173')
    const { env } = await import('./env')
    expect(env.NEXT_PUBLIC_APP_URL).toBe('http://localhost:5173')
  })

  it('adds https:// when NEXT_PUBLIC_APP_URL has no scheme, so links do not become paths on this site', async () => {
    vi.stubEnv('NEXT_PUBLIC_APP_URL', 'pretzel-console.mykka.ai')
    const { env } = await import('./env')
    expect(env.NEXT_PUBLIC_APP_URL).toBe('https://pretzel-console.mykka.ai')
  })

  it('treats empty NEXT_PUBLIC_APP_URL as unset and falls back to the production origin', async () => {
    vi.stubEnv('NEXT_PUBLIC_APP_URL', '   ')
    const { env } = await import('./env')
    expect(env.NEXT_PUBLIC_APP_URL).toBe('https://pretzel-console.mykka.ai')
  })

  it('rejects Vercel [SENSITIVE] placeholders for NEXT_PUBLIC_APP_URL', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_APP_URL: '[SENSITIVE]' })).toThrow(/Sensitive/i)
  })

  it('validates LogRocket, GA4, Meta Pixel, and Sentry env formats', () => {
    const parsed = parseEnv({
      NEXT_PUBLIC_LOGROCKET_ID: 'mykkaai/mykka-web',
      NEXT_PUBLIC_GA_MEASUREMENT_ID: 'G-ABC123DEF4',
      NEXT_PUBLIC_META_PIXEL_ID: '123456789012345',
      NEXT_PUBLIC_SENTRY_DSN: 'https://key@o123.ingest.de.sentry.io/456',
    })
    expect(parsed.NEXT_PUBLIC_LOGROCKET_ID).toBe('mykkaai/mykka-web')
    expect(parsed.NEXT_PUBLIC_GA_MEASUREMENT_ID).toBe('G-ABC123DEF4')
    expect(parsed.NEXT_PUBLIC_META_PIXEL_ID).toBe('123456789012345')
  })

  it('rejects malformed or masked NEXT_PUBLIC_LOGROCKET_ID', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_LOGROCKET_ID: '[SENSITIVE]' })).toThrow(/NEXT_PUBLIC_LOGROCKET_ID/)
  })

  it('rejects malformed NEXT_PUBLIC_GA_MEASUREMENT_ID and NEXT_PUBLIC_META_PIXEL_ID', () => {
    expect(() => parseEnv({ NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-123');alert(1)//" })).toThrow(
      /NEXT_PUBLIC_GA_MEASUREMENT_ID/,
    )
    expect(() => parseEnv({ NEXT_PUBLIC_META_PIXEL_ID: 'not-numeric' })).toThrow(/NEXT_PUBLIC_META_PIXEL_ID/)
  })
})

describe('withScheme', () => {
  it('keeps a full origin and drops trailing slashes and spaces', () => {
    expect(withScheme('https://pretzel-console.mykka.ai/')).toBe('https://pretzel-console.mykka.ai')
    expect(withScheme(' http://localhost:5173 ')).toBe('http://localhost:5173')
  })

  it('prefixes a bare host', () => {
    expect(withScheme('staging-console.mykka.ai')).toBe('https://staging-console.mykka.ai')
  })
})
