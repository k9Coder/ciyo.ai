import type { Metadata } from 'next'
import { PRETZEL_VISIBLE } from './config'
import type { Locale } from './i18n'

export const SITE_URL = 'https://mykka.ai'

export const DEFAULT_OG_IMAGE = {
  url: PRETZEL_VISIBLE ? '/images/og-default.png' : '/images/og-nora.png',
  width: 1200,
  height: 630,
  alt: PRETZEL_VISIBLE ? 'Pretzel by mykka.ai — AI Data Loss Prevention' : 'Nora by mykka.ai — appointments on WhatsApp',
}

interface SocialMetadataInput {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
  locale?: Locale
}

/**
 * Builds OpenGraph + Twitter card metadata while preserving the default preview image.
 * Next.js shallow-replaces `openGraph` when a child route defines it, so every page must
 * spread these fields rather than setting a bare `{ title, description }` object.
 */
export function buildSocialMetadata({
  title,
  description,
  path = '/',
  type = 'website',
  locale = 'en',
}: SocialMetadataInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
  return {
    openGraph: {
      type,
      locale: locale === 'he' ? 'he_IL' : 'en_US',
      siteName: 'mykka.ai',
      url,
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@mykka_ai',
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  }
}
