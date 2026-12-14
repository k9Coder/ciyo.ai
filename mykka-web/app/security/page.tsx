import type { Metadata } from 'next'
import { SecurityPage } from '@/components/pages/SecurityPage'
import { PRETZEL_VISIBLE } from '@/lib/config'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { securityFaq } from '@/lib/security-content'

export const metadata: Metadata = {
  // Open to existing Pretzel users, but kept out of search while Pretzel is hidden.
  ...(!PRETZEL_VISIBLE && { robots: { index: false } }),
  title: 'AI DLP Security Architecture — How Pretzel Handles Your Data',
  description: 'Pretzel runs detection locally on the device — full prompt text never reaches mykka.ai servers. Here is exactly what is stored, where, and what we have not done yet.',
  alternates: { canonical: 'https://mykka.ai/security', languages: languageAlternates('/security') },
  ...buildSocialMetadata({
    title: 'Security & Trust — How Pretzel Handles Your Data',
    description: 'Detection runs locally. Full prompt text is never transmitted to mykka.ai. See exactly what is stored and where.',
    path: '/security',
  }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: 'https://mykka.ai/security',
  mainEntity: securityFaq('en').map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SecurityPage locale="en" />
    </>
  )
}
