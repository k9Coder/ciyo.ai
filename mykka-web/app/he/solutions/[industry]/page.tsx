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
  const { metaTitle: title, metaDescription: description } = industries('he')[industry]
  const path = `/he/solutions/${industry}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `https://mykka.ai${path}`, languages: languageAlternates(`/solutions/${industry}`) },
    ...buildSocialMetadata({ title, description, path, locale: 'he' }),
  }
}

export default async function Page({ params }: Props) {
  const { industry } = await params
  if (!isIndustry(industry)) notFound()
  return <SolutionPage locale="he" industry={industry} />
}
