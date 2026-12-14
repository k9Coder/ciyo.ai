import type { Metadata } from 'next'
import { NoraPricingPage } from '@/components/pages/NoraPricingPage'
import { PricingPage } from '@/components/pages/PricingPage'
import { IS_PILOT_MODE, PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { noraPlans, noraPricingFaq } from '@/lib/nora-pricing'
import { pilotFaq } from '@/lib/pricing-faq'

const NORA_DESCRIPTION =
  'Nora books appointments on WhatsApp for service businesses, from ₪199 a month plus VAT, with no setup fee. Packages for barbershops and studios too.'

const noraMetadata: Metadata = {
  title: { absolute: 'Nora pricing — from ₪199 a month | mykka.ai' },
  description: NORA_DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/pricing', languages: languageAlternates('/pricing') },
  ...buildSocialMetadata({ title: 'Nora pricing — from ₪199 a month', description: NORA_DESCRIPTION, path: '/pricing' }),
}

const pretzelMetadata: Metadata = IS_PILOT_MODE
  ? {
      title: 'Pricing — Pretzel AI DLP | Free during early access',
      description: 'Pretzel is free during early access (up to 50 people, no cap on scans). Pricing will be announced with notice before anything changes.',
      alternates: { canonical: 'https://mykka.ai/pricing', languages: languageAlternates('/pricing') },
      ...buildSocialMetadata({
        title: 'Pricing — Pretzel AI DLP | Free during early access',
        description: 'All features free during early access (up to 50 people, no cap on scans). Pricing will be announced with notice before anything changes.',
        path: '/pricing',
      }),
    }
  : {
      title: 'Pricing — Pretzel AI DLP | Free to $15/user/mo',
      description: 'Transparent pricing for AI prompt data loss prevention. Free tier for individuals, $49/mo flat for small teams, $15/user/mo for full team protection.',
      alternates: { canonical: 'https://mykka.ai/pricing', languages: languageAlternates('/pricing') },
      ...buildSocialMetadata({
        title: 'Pricing — Pretzel AI DLP | Free to $15/user/mo',
        description: 'Start free. Scale when you need it. No surprise invoices.',
        path: '/pricing',
      }),
    }

// Nora's prices while Pretzel is hidden, Pretzel's otherwise.
export const metadata: Metadata = PRETZEL_VISIBLE ? pretzelMetadata : noraMetadata

const paidJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Pretzel',
      brand: { '@id': 'https://mykka.ai/#org' },
      description: 'Browser-native AI DLP for enterprise teams.',
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: '0',
        highPrice: '49',
        offerCount: '3',
        offers: [
          { '@type': 'Offer', name: 'Solo', price: '0', priceCurrency: 'USD', description: 'Free for up to 3 users' },
          { '@type': 'Offer', name: 'Starter', price: '49', priceCurrency: 'USD', description: 'Flat rate per month for up to 25 users' },
          { '@type': 'Offer', name: 'Business', price: '15', priceCurrency: 'USD', description: 'Per user per month, unlimited users' },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      url: 'https://mykka.ai/pricing',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What counts as a scan in Pretzel?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every time the Pretzel extension evaluates a prompt against your policy rules counts as one scan. Scans are counted when a prompt is submitted, not when the page loads.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does Pretzel AI DLP cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pretzel is free for up to 3 users. The Starter plan is $49/month flat for up to 25 users. The Business plan is $15 per user per month (or $12 annually) for unlimited users with all detection types, AI policy assistant, and 12-month audit log. Enterprise pricing is custom for 500+ seat deployments.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Pretzel store the contents of AI prompts?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The full text of a prompt is never stored. Pretzel records which rule fired, which AI site, and which member triggered the event. For rules configured to report matched content, a short excerpt is stored in the audit log.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there a free trial on Pretzel paid plans?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '14-day free trial on Business. No credit card required to start.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens when I hit my scan limit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'On the free tier, once you reach 500 scans the extension stops scanning new prompts until the next month begins. Paid tiers have generous limits — most teams never hit them.',
          },
        },
      ],
    },
  ],
}

const pilotJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Pretzel',
      brand: { '@id': 'https://mykka.ai/#org' },
      description: 'Browser-native AI DLP for teams.',
      offers: {
        '@type': 'Offer',
        name: 'Early access',
        price: '0',
        priceCurrency: 'USD',
        description: 'Free during early access',
      },
    },
    {
      '@type': 'FAQPage',
      url: 'https://mykka.ai/pricing',
      mainEntity: pilotFaq('en').map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

const noraJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'Nora',
      brand: { '@type': 'Organization', '@id': 'https://mykka.ai/#org', name: 'mykka.ai' },
      description: NORA_DESCRIPTION,
      offers: noraPlans('en').map(({ name, price }) => ({
        '@type': 'Offer',
        name,
        price: String(price),
        priceCurrency: 'ILS',
        url: 'https://mykka.ai/pricing',
        priceSpecification: { '@type': 'UnitPriceSpecification', price: String(price), priceCurrency: 'ILS', unitCode: 'MON', valueAddedTaxIncluded: false },
      })),
    },
    {
      '@type': 'FAQPage',
      url: 'https://mykka.ai/pricing',
      mainEntity: noraPricingFaq('en').map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

const jsonLd = !PRETZEL_VISIBLE ? noraJsonLd : IS_PILOT_MODE ? pilotJsonLd : paidJsonLd

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {PRETZEL_VISIBLE ? <PricingPage locale="en" /> : <NoraPricingPage locale="en" />}
    </>
  )
}
