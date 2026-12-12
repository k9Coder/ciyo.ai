import type { Metadata } from 'next'
import { DESKTOP_DOWNLOADS_ENABLED, IS_PILOT_MODE } from '@/lib/config'
import { buildSocialMetadata } from '@/lib/metadata'
import { Hero } from '@/components/sections/Hero'
import { FactsStrip } from '@/components/sections/FactsStrip'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { ProductParts } from '@/components/sections/ProductParts'
import { TeamsStrip } from '@/components/sections/TeamsStrip'
import { DiscordCard } from '@/components/sections/DiscordCard'
import { CTABanner } from '@/components/sections/CTABanner'

export const metadata: Metadata = {
  // absolute: the root layout's '%s | Pretzel' template would repeat the product name.
  title: { absolute: 'Pretzel by mykka.ai — AI Data Loss Prevention for Enterprise' },
  description: IS_PILOT_MODE
    ? `Pretzel checks every prompt to ChatGPT, Claude and Gemini before it is sent, and catches personal data, passwords and code. ${DESKTOP_DOWNLOADS_ENABLED ? 'Chrome extension and desktop app' : 'Chrome and Edge extension'}, with detection on the device. Free during the pilot.`
    : `Pretzel checks every prompt to ChatGPT, Claude and Gemini before it is sent, and catches personal data, passwords and code. ${DESKTOP_DOWNLOADS_ENABLED ? 'Chrome extension and desktop app' : 'Chrome and Edge extension'}, with detection on the device. Free for teams up to 3 users.`,
  alternates: { canonical: 'https://mykka.ai/pretzel' },
  ...buildSocialMetadata({
    title: 'Pretzel — AI Data Loss Prevention by mykka.ai',
    description: 'Let your team use AI. Keep client data out of it. Pretzel checks every prompt before it\'s sent and offers to remove personal data, passwords and code. No network changes required.',
    path: '/pretzel',
  }),
}

const offers = IS_PILOT_MODE
  ? [{ '@type': 'Offer', name: 'Pilot', price: '0', priceCurrency: 'USD', description: 'Free during the pilot' }]
  : [
      { '@type': 'Offer', name: 'Solo', price: '0', priceCurrency: 'USD', description: 'Free for teams up to 3 users' },
      { '@type': 'Offer', name: 'Business', price: '15', priceCurrency: 'USD', description: 'Per user per month, unlimited users' },
    ]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // The Organization node lives on the homepage (app/page.tsx); this references it by @id.
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://mykka.ai/#pretzel',
      name: 'Pretzel',
      alternateName: 'Pretzel by mykka.ai',
      applicationCategory: 'SecurityApplication',
      applicationSubCategory: 'Data Loss Prevention',
      operatingSystem: 'Chrome, Windows, macOS',
      description: 'Pretzel is a Chrome extension and desktop app that prevents employees from sending sensitive organizational data — PII, credentials, source code, API keys — to AI tools like ChatGPT, Claude, and Gemini. Detection runs on the device before any prompt is submitted. Security administrators configure and publish policies through Pretzel Console.',
      url: 'https://mykka.ai/pretzel',
      downloadUrl: 'https://mykka.ai/download',
      offers,
      publisher: { '@id': 'https://mykka.ai/#org' },
    },
  ],
}

export default function PretzelPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <FactsStrip />
      <HowItWorks />
      <ProductParts />
      <TeamsStrip />
      <DiscordCard />
      <CTABanner />
    </>
  )
}
