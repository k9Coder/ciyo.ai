import { describe, expect, it } from 'vitest'
import { DEFAULT_OG_IMAGE, buildSocialMetadata } from './metadata'

describe('buildSocialMetadata', () => {
  it('always preserves the default OG and Twitter preview images', () => {
    const meta = buildSocialMetadata({
      title: 'How Pretzel Works',
      description: 'Browser and desktop AI DLP.',
      path: '/product',
    })

    expect(meta.openGraph?.url).toBe('https://mykka.ai/product')
    expect(meta.openGraph?.siteName).toBe('mykka.ai')
    expect(meta.openGraph?.images).toEqual([DEFAULT_OG_IMAGE])
    expect(meta.twitter?.images).toEqual([DEFAULT_OG_IMAGE.url])
  })

  it('normalizes the homepage URL without trailing path duplication', () => {
    const meta = buildSocialMetadata({
      title: 'Pretzel',
      description: 'AI DLP',
      path: '/',
    })
    expect(meta.openGraph?.url).toBe('https://mykka.ai')
  })
})
