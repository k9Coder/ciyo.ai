import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { SolutionPage } from '@/components/pages/SolutionPage'
import { languageAlternates } from '@/lib/i18n'
import { INDUSTRY_SLUGS, industries, isIndustry } from '@/lib/industries'
import { buildSocialMetadata } from '@/lib/metadata'

type Props = { params: Promise<{ industry: string }> }

export function generateStaticParams() {
  return INDUSTRY_SLUGS.map((industry) => ({ industry }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params
  if (!isIndustry(industry)) return {}
  const { metaTitle: title, metaDescription: description } = industries('en')[industry]
  const path = `/solutions/${industry}`
  return {
    title,
    description,
    alternates: { canonical: `https://mykka.ai${path}`, languages: languageAlternates(path) },
    ...buildSocialMetadata({ title, description, path }),
  }
}

export default async function Page({ params }: Props) {
  const { industry } = await params
  if (!isIndustry(industry)) notFound()
  const data = industries('en')[industry]

  const pageUrl = `https://mykka.ai/solutions/${industry}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `AI DLP for ${data.name}`,
        serviceType: 'AI Data Loss Prevention',
        description: data.solution,
        provider: { '@id': 'https://mykka.ai/#org', '@type': 'Organization', name: 'mykka.ai', url: 'https://mykka.ai' },
        areaServed: 'Worldwide',
        audience: { '@type': 'Audience', audienceType: `${data.name} organizations` },
        url: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mykka.ai/' },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://mykka.ai/solutions' },
          { '@type': 'ListItem', position: 3, name: data.name, item: pageUrl },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SolutionPage locale="en" industry={industry} />
    </>
  )
}
