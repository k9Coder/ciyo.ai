import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NoraBusinessPage } from '@/components/pages/NoraBusinessPage'
import { languageAlternates } from '@/lib/i18n'
import { buildSocialMetadata } from '@/lib/metadata'
import { NORA_BUSINESS_SLUGS, isNoraBusiness, noraBusinesses } from '@/lib/nora-business'

type Props = { params: Promise<{ business: string }> }

export function generateStaticParams() {
  return NORA_BUSINESS_SLUGS.map((business) => ({ business }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { business } = await params
  if (!isNoraBusiness(business)) return {}
  const { metaTitle: title, metaDescription: description } = noraBusinesses('he')[business]
  const path = `/he/nora/${business}`
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `https://mykka.ai${path}`, languages: languageAlternates(`/nora/${business}`) },
    ...buildSocialMetadata({ title, description, path, locale: 'he' }),
  }
}

export default async function Page({ params }: Props) {
  const { business } = await params
  if (!isNoraBusiness(business)) notFound()
  return <NoraBusinessPage locale="he" business={business} />
}
