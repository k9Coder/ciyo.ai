import { describe, expect, it } from 'vitest'
import { NORA_PILOT_ACTIVE, noraPilotOffer, noraPlans, noraPricingFaq } from './nora-pricing'

describe('noraPlans', () => {
  it('has the approved regular and launch pilot monthly prices', () => {
    expect(noraPlans('en').map(({ id, price, pilotPrice }) => [id, price, pilotPrice])).toEqual([
      ['starter', 149, 99],
      ['growth', 229, 149],
      ['team', 349, 229],
    ])
  })

  it('keeps pilot prices below standard prices and flags one recommended tier', () => {
    const plans = noraPlans('en')
    for (const p of plans) expect(p.pilotPrice).toBeLessThan(p.price)
    expect(plans.filter((p) => p.recommended).map((p) => p.id)).toEqual(['growth'])
    expect(NORA_PILOT_ACTIVE).toBe(true)
  })

  it('offers the same thing in both languages', () => {
    const shape = (locale: 'en' | 'he') =>
      noraPlans(locale).map(({ id, price, pilotPrice, recommended, features, includes }) => [
        id,
        price,
        pilotPrice,
        Boolean(recommended),
        features.length,
        Boolean(includes),
      ])
    expect(shape('he')).toEqual(shape('en'))
    expect(noraPricingFaq('he')).toHaveLength(noraPricingFaq('en').length)
    expect(noraPilotOffer('he').headline.length).toBeGreaterThan(0)
    expect(noraPilotOffer('en').headline.length).toBeGreaterThan(0)
  })
})
