import type { Metadata } from 'next'
import { SolutionsPage } from '@/components/pages/SolutionsPage'
import { languageAlternates } from '@/lib/i18n'
import { INDUSTRY_SLUGS, industries } from '@/lib/industries'
import { buildSocialMetadata } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'AI DLP Solutions by Industry — Healthcare, Legal, Fintech, Engineering',
  description: 'Starter policy templates plus a full custom rule engine and AI assistant, for healthcare, legal, fintech, and engineering teams. Activate a template in minutes, then configure exactly what to catch.',
  alternates: { canonical: 'https://mykka.ai/solutions', languages: languageAlternates('/solutions') },
  ...buildSocialMetadata({
    title: 'AI DLP Solutions by Industry — Pretzel',
    description: 'Starter policy templates plus a custom rule engine and AI assistant, for healthcare, legal, fintech, and engineering teams.',
    path: '/solutions',
  }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: 'https://mykka.ai/solutions',
  name: 'AI DLP Solutions by Industry',
  description: 'Starter policy templates plus a custom rule engine and AI assistant, for healthcare, legal, fintech, and engineering teams.',
  publisher: { '@id': 'https://mykka.ai/#org', '@type': 'Organization', name: 'mykka.ai', url: 'https://mykka.ai' },
  hasPart: INDUSTRY_SLUGS.map((slug) => ({
    '@type': 'WebPage',
    url: `https://mykka.ai/solutions/${slug}`,
    name: `AI DLP for ${industries('en')[slug].name}`,
    description: industries('en')[slug].card,
  })),
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SolutionsPage locale="en" />
    </>
  )
}
