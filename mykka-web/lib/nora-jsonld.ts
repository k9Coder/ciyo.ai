import { localizedPath, translator, type Locale } from './i18n'
import { SITE_URL } from './metadata'
import { noraBusinesses, noraFaq, type NoraBusinessSlug } from './nora-business'
import { activePlanPrice, noraPlans, noraPricingFaq } from './nora-pricing'
import type { PricingFaqItem } from './pricing-faq'

/** Structured data for search engines and AI assistants. Both languages describe the same company and product. */
const ORG_ID = `${SITE_URL}/#org`
const NORA_ID = `${SITE_URL}/#nora`
const pageUrl = (path: string, locale: Locale) => `${SITE_URL}${localizedPath(path, locale)}`
const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes })

export const organization = (description: string) => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'mykka.ai',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png`, width: 512, height: 512 },
  description,
  email: 'hello@mykka.ai',
  foundingDate: '2024',
  sameAs: ['https://www.linkedin.com/company/mykka-ai', 'https://twitter.com/mykka_ai'],
})

function nora(locale: Locale, description: string, planIds?: readonly string[]) {
  const t = translator(locale)
  return {
    '@type': 'SoftwareApplication',
    '@id': NORA_ID,
    name: t('Nora', 'נורה'),
    alternateName: t(['Nora by mykka.ai', 'נורה'], ['Nora', 'נורה מבית mykka.ai']),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'WhatsApp',
    description,
    url: pageUrl('/nora', locale),
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: 'mykka.ai', url: SITE_URL },
    offers: noraPlans(locale).filter(({ id }) => !planIds || planIds.includes(id)).map((plan) => {
      const offerPrice = activePlanPrice(plan)
      return {
        '@type': 'Offer',
        name: plan.name,
        price: String(offerPrice),
        priceCurrency: 'ILS',
        url: pageUrl('/pricing', locale),
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(offerPrice), priceCurrency: 'ILS', unitCode: 'MON', valueAddedTaxIncluded: false },
      }
    }),
  }
}

const faqPage = (path: string, locale: Locale, items: PricingFaqItem[]) => ({
  '@type': 'FAQPage',
  url: pageUrl(path, locale),
  inLanguage: locale,
  mainEntity: items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
})

const breadcrumbs = (locale: Locale, trail: ReadonlyArray<readonly [name: string, path: string]>) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: pageUrl(path, locale) })),
})

export function homeJsonLd(locale: Locale, description: string) {
  return graph(
    organization(description),
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'mykka.ai', url: SITE_URL, inLanguage: ['en', 'he'], publisher: { '@id': ORG_ID } },
  )
}

export function noraJsonLd(locale: Locale, description: string) {
  const t = translator(locale)
  return graph(
    nora(locale, description),
    {
      '@type': 'VideoObject',
      name: t('Nora in action', 'נורה בפעולה'),
      description: t(
        'Nora books an appointment on WhatsApp, adds it to Google Calendar, sends a reminder and cancels a whole day for the owner.',
        'נורה קובעת תור בוואטסאפ, מכניסה אותו ליומן Google, שולחת תזכורת ומבטלת לבעל העסק יום שלם.',
      ),
      thumbnailUrl: `${SITE_URL}${t('/images/nora-promo-poster.jpg', '/images/nora-promo-poster-he.jpg')}`,
      contentUrl: `${SITE_URL}${t('/videos/nora-promo.mp4', '/videos/nora-promo-he.mp4')}`,
      uploadDate: t('2026-12-09T00:00:00+02:00', '2026-12-14T00:00:00+02:00'),
      duration: 'PT47S',
      inLanguage: locale,
    },
    faqPage('/nora', locale, noraFaq(locale)),
    breadcrumbs(locale, [['mykka.ai', '/'], [t('Nora', 'נורה'), '/nora']]),
  )
}

export function noraPricingJsonLd(locale: Locale, description: string) {
  return graph(
    nora(locale, description),
    faqPage('/pricing', locale, noraPricingFaq(locale)),
    breadcrumbs(locale, [['mykka.ai', '/'], [translator(locale)('Pricing', 'מחירים'), '/pricing']]),
  )
}

export function noraBusinessJsonLd(locale: Locale, slug: NoraBusinessSlug) {
  const b = noraBusinesses(locale)[slug]
  return graph(
    nora(locale, b.answer, b.plans.map(({ id }) => id)),
    faqPage(`/nora/${slug}`, locale, b.faq),
    breadcrumbs(locale, [['mykka.ai', '/'], [translator(locale)('Nora', 'נורה'), '/nora'], [b.name, `/nora/${slug}`]]),
  )
}
