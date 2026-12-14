import type { Metadata } from 'next'
import { HomePage } from '@/components/pages/HomePage'
import { PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION = !PRETZEL_VISIBLE
  ? 'mykka.ai builds focused AI products. Nora manages appointments, calendar and clients on WhatsApp for service businesses, in Hebrew and English.'
  : 'mykka.ai builds focused AI products. Pretzel keeps company data out of AI tools like ChatGPT, Claude and Gemini. Nora manages appointments, calendar and clients on WhatsApp for service businesses.'

export const metadata: Metadata = {
  title: { absolute: PRETZEL_VISIBLE ? 'mykka.ai — Pretzel and Nora, AI products that take work off your plate' : 'mykka.ai — Nora, appointments on WhatsApp for service businesses' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/', languages: languageAlternates('/') },
  ...buildSocialMetadata({ title: PRETZEL_VISIBLE ? 'mykka.ai — Pretzel and Nora' : 'mykka.ai — Nora, appointments on WhatsApp', description: DESCRIPTION, path: '/' }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://mykka.ai/#org',
      name: 'mykka.ai',
      url: 'https://mykka.ai',
      logo: { '@type': 'ImageObject', url: 'https://mykka.ai/images/logo.png', width: 512, height: 512 },
      description: !PRETZEL_VISIBLE ? DESCRIPTION : 'mykka.ai builds Pretzel, an AI data loss prevention platform that keeps sensitive data out of AI tools, and Nora, a WhatsApp appointment, calendar and client management system for service businesses.',
      foundingDate: '2024',
      sameAs: ['https://www.linkedin.com/company/mykka-ai', 'https://twitter.com/mykka_ai'],
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage locale="en" />
    </>
  )
}
