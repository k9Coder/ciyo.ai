import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { NoraPage } from '@/components/pages/NoraPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { noraJsonLd } from '@/lib/nora-jsonld'

const DESCRIPTION =
  'Nora books, moves and cancels appointments on WhatsApp for you, and syncs with Google Calendar. For barbershops, clinics, studios and other service businesses.'

export const metadata: Metadata = {
  title: { absolute: 'Nora: WhatsApp appointment booking for businesses | mykka.ai' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/nora', languages: languageAlternates('/nora') },
  ...buildSocialMetadata({ title: 'Nora: WhatsApp appointment booking for businesses', description: DESCRIPTION, path: '/nora' }),
}

export default function Page() {
  return (
    <>
      <JsonLd data={noraJsonLd('en', DESCRIPTION)} />
      <NoraPage locale="en" />
    </>
  )
}
