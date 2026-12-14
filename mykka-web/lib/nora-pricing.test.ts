import { describe, expect, it } from 'vitest'
import { noraPlans, noraPricingFaq } from './nora-pricing'

describe('noraPlans', () => {
  it('has the approved monthly prices', () => {
    expect(noraPlans('en').map(({ id, price }) => [id, price])).toEqual([['basic', 199], ['pro', 349], ['barbers', 399], ['studios', 399]])
  })

  it('offers the same thing in both languages', () => {
    const shape = (locale: 'en' | 'he') => noraPlans(locale).map(({ id, price, features, includes }) => [id, price, features.length, Boolean(includes)])
    expect(shape('he')).toEqual(shape('en'))
    expect(noraPricingFaq('he')).toHaveLength(noraPricingFaq('en').length)
  })
})
