import type { Metadata } from 'next'
import { ProductPage } from '@/components/pages/ProductPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { productFaq } from '@/lib/product-faq'

export const metadata: Metadata = {
  title: 'How Pretzel Works — Browser and Desktop AI DLP',
  description: 'Pretzel checks AI prompts before they are sent, blocking PII, credentials, and sensitive data from reaching ChatGPT, Claude, and Gemini. One policy, managed in one console.',
  alternates: { canonical: 'https://mykka.ai/product', languages: languageAlternates('/product') },
  ...buildSocialMetadata({
    title: 'How Pretzel Works — Browser and Desktop AI DLP',
    description: 'On-device AI DLP with one console you run. Sensitive data is stopped at the point of input, before it reaches the AI provider.',
    path: '/product',
  }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://mykka.ai/#pretzel',
      name: 'Pretzel',
      applicationCategory: 'SecurityApplication',
      applicationSubCategory: 'Data Loss Prevention',
      operatingSystem: 'Chrome, Windows, macOS',
      description: 'Chrome extension and desktop app that prevent employees from sending sensitive data to AI tools. Checks prompts before submission using pattern, entropy, keyword, and score-based detection.',
      url: 'https://mykka.ai/product',
    },
    {
      '@type': 'FAQPage',
      mainEntity: productFaq('en').map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductPage locale="en" />
    </>
  )
}
