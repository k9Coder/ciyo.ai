import type { Metadata } from 'next'
import { NoraPage } from '@/components/pages/NoraPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'

const DESCRIPTION =
  'Nora by mykka.ai is a WhatsApp appointment, calendar and client management system for service businesses. Customers book, move and cancel in chat, and it all syncs with Google Calendar, in Hebrew or English.'

export const metadata: Metadata = {
  title: { absolute: 'Nora by mykka.ai — WhatsApp appointment system for service businesses' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/nora', languages: languageAlternates('/nora') },
  ...buildSocialMetadata({ title: 'Nora — appointments on WhatsApp, by mykka.ai', description: DESCRIPTION, path: '/nora' }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://mykka.ai/#nora',
  name: 'Nora',
  alternateName: 'Nora by mykka.ai',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'WhatsApp',
  description: DESCRIPTION,
  url: 'https://mykka.ai/nora',
  publisher: { '@id': 'https://mykka.ai/#org' },
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <NoraPage locale="en" />
    </>
  )
}
