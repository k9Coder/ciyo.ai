import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { HEBREW_PATHS, hasHebrew, languageAlternates, localeFromPath, localizedPath, stripLocale, switchPath, translator } from './i18n'
import { INDUSTRY_SLUGS } from './industries'
import { NORA_BUSINESS_SLUGS } from './nora-business'

describe('localeFromPath', () => {
  it('reads Hebrew only from the /he segment', () => {
    expect(localeFromPath('/he')).toBe('he')
    expect(localeFromPath('/he/nora')).toBe('he')
    expect(localeFromPath('/')).toBe('en')
    expect(localeFromPath('/health')).toBe('en')
  })
})

describe('stripLocale', () => {
  it('returns the English path of a page', () => {
    expect(stripLocale('/he')).toBe('/')
    expect(stripLocale('/he/nora')).toBe('/nora')
    expect(stripLocale('/pricing')).toBe('/pricing')
  })
})

describe('localizedPath', () => {
  it('links to the Hebrew page when there is one, keeping the hash', () => {
    expect(localizedPath('/', 'he')).toBe('/he')
    expect(localizedPath('/nora#video', 'he')).toBe('/he/nora#video')
  })

  it('leaves untranslated pages, other sites and in-page links alone', () => {
    expect(localizedPath('/about', 'he')).toBe('/about')
    expect(localizedPath('mailto:hello@mykka.ai', 'he')).toBe('mailto:hello@mykka.ai')
    expect(localizedPath('#video', 'he')).toBe('#video')
    expect(localizedPath('/nora', 'en')).toBe('/nora')
  })
})

describe('switchPath', () => {
  it('keeps the visitor on the same page', () => {
    expect(switchPath('/nora')).toBe('/he/nora')
    expect(switchPath('/he/nora')).toBe('/nora')
    expect(switchPath('/')).toBe('/he')
    expect(switchPath('/he')).toBe('/')
  })

  it('goes to the Hebrew home page from a page that is English only', () => {
    expect(switchPath('/blog/some-post')).toBe('/he')
  })
})

describe('languageAlternates', () => {
  it('gives both languages and a default', () => {
    expect(languageAlternates('/nora')).toEqual({
      en: 'https://mykka.ai/nora',
      he: 'https://mykka.ai/he/nora',
      'x-default': 'https://mykka.ai/nora',
    })
    expect(languageAlternates('/').he).toBe('https://mykka.ai/he')
  })
})

describe('HEBREW_PATHS', () => {
  it('only lists pages that exist under app/he', () => {
    for (const p of HEBREW_PATHS) {
      const file = p.replace(/^\/solutions\/.+/, '/solutions/[industry]').replace(/^\/nora\/.+/, '/nora/[business]')
      expect(existsSync(path.join(__dirname, '../app/he', file, 'page.tsx')), p).toBe(true)
    }
  })

  it('ignores the hash when checking a link', () => {
    expect(hasHebrew('/nora#video')).toBe(true)
    expect(hasHebrew('/download#enterprise')).toBe(false)
  })

  it('has every Nora business page', () => {
    for (const slug of NORA_BUSINESS_SLUGS) expect(hasHebrew(`/nora/${slug}`), slug).toBe(true)
  })

  it('has every industry, so none is missing from the sitemap and the menus', () => {
    for (const slug of INDUSTRY_SLUGS) expect(hasHebrew(`/solutions/${slug}`), slug).toBe(true)
  })
})

describe('translator', () => {
  it('picks the language', () => {
    expect(translator('en')('Hi', 'היי')).toBe('Hi')
    expect(translator('he')('Hi', 'היי')).toBe('היי')
  })
})
