import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { HomePage } from '@/components/pages/HomePage'
import { PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { homeJsonLd, organization } from '@/lib/nora-jsonld'

const DESCRIPTION = !PRETZEL_VISIBLE
  ? 'mykka.ai builds focused AI products. Nora manages appointments, calendar and clients on WhatsApp for service businesses, in Hebrew and English.'
  : 'mykka.ai builds focused AI products. Pretzel keeps company data out of AI tools like ChatGPT, Claude and Gemini. Nora manages appointments, calendar and clients on WhatsApp for service businesses.'

export const metadata: Metadata = {
  title: { absolute: PRETZEL_VISIBLE ? 'mykka.ai — Pretzel and Nora, AI products that take work off your plate' : 'mykka.ai | Nora, the AI assistant for booking on WhatsApp' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/', languages: languageAlternates('/') },
  ...buildSocialMetadata({ title: PRETZEL_VISIBLE ? 'mykka.ai — Pretzel and Nora' : 'mykka.ai | Nora, the AI assistant for booking on WhatsApp', description: DESCRIPTION, path: '/' }),
}

const jsonLd = PRETZEL_VISIBLE
  ? {
      '@context': 'https://schema.org',
      '@graph': [organization('mykka.ai builds Pretzel, an AI data loss prevention platform that keeps sensitive data out of AI tools, and Nora, a WhatsApp appointment, calendar and client management system for service businesses.')],
    }
  : homeJsonLd('en', DESCRIPTION)

export default function Page() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <HomePage locale="en" />
    </>
  )
}
