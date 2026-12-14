import { describe, expect, it } from 'vitest'
import { isListed, pretzelRedirects } from './pretzel-paths'

describe('isListed', () => {
  it('drops every Pretzel page while Pretzel is hidden, and keeps the rest', () => {
    for (const p of ['/pretzel', '/product', '/solutions', '/solutions/legal', '/blog/some-post', '/about', '/security', '/download']) {
      expect(isListed(p, false), p).toBe(false)
    }
    for (const p of ['/', '/nora', '/pricing', '/privacy', '/terms', '/accessibility']) expect(isListed(p, false), p).toBe(true)
  })

  it('lists everything again when Pretzel is shown', () => {
    expect(isListed('/pretzel', true)).toBe(true)
  })
})

describe('pretzelRedirects', () => {
  const rules = pretzelRedirects(false)

  it('sends each language to its own home page, never permanently', () => {
    expect(rules).toContainEqual({ source: '/product/:path*', destination: '/', permanent: false })
    expect(rules).toContainEqual({ source: '/he/product/:path*', destination: '/he', permanent: false })
    expect(rules.every((r) => !r.permanent)).toBe(true)
  })

  it('leaves the pages existing Pretzel users need', () => {
    expect(rules.some((r) => /download|security|privacy|terms|pricing/.test(r.source))).toBe(false)
  })

  it('is off when Pretzel is shown', () => {
    expect(pretzelRedirects(true)).toEqual([])
  })
})
