import { describe, expect, it } from 'vitest'
import { NORA_BUSINESS_SLUGS, noraBusinesses, noraFaq } from './nora-business'
import { noraBusinessJsonLd, noraJsonLd } from './nora-jsonld'
import { noraPlans } from './nora-pricing'

const prices = noraPlans('en').flatMap((p) => [p.price, p.pilotPrice])

describe('Nora business pages', () => {
  for (const locale of ['en', 'he'] as const) {
    it.each(NORA_BUSINESS_SLUGS)(`${locale}: the %s title and description fit in a search result`, (slug) => {
      const b = noraBusinesses(locale)[slug]
      expect(b.metaTitle.length).toBeLessThanOrEqual(60)
      expect(b.metaDescription.length).toBeLessThanOrEqual(160)
    })

    it(`${locale}: quotes only real package prices`, () => {
      // The example chats show made-up prices of made-up businesses.
      const text = JSON.stringify([noraFaq(locale), NORA_BUSINESS_SLUGS.map((s) => ({ ...noraBusinesses(locale)[s], example: null }))])
      const quoted = [...text.matchAll(/₪(\d+)/g)].map((m) => Number(m[1]))
      expect(quoted.length).toBeGreaterThan(0)
      for (const price of quoted) expect(prices).toContain(price)
    })
  }

  it('says the same things in both languages', () => {
    const shape = (locale: 'en' | 'he') => NORA_BUSINESS_SLUGS.map((slug) => {
      const b = noraBusinesses(locale)[slug]
      return [b.features.length, b.faq.length, b.example.messages?.length, b.plans.map((p) => p.id)]
    })
    expect(shape('he')).toEqual(shape('en'))
    expect(noraFaq('he')).toHaveLength(noraFaq('en').length)
  })
})

describe('structured data', () => {
  it('links to the page in its own language', () => {
    expect(JSON.stringify(noraBusinessJsonLd('he', 'studios'))).toContain('https://mykka.ai/he/nora/studios')
    expect(JSON.stringify(noraJsonLd('en', 'x'))).not.toContain('mykka.ai/he')
  })
})
