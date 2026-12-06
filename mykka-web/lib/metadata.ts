import type { Metadata } from 'next'

export const SITE_URL = 'https://mykka.ai'

export const DEFAULT_OG_IMAGE = {
  url: '/images/og-default.png',
  width: 1200,
  height: 630,
  alt: 'Pretzel by mykka.ai — AI Data Loss Prevention',
} as const

interface SocialMetadataInput {
  title: string
  description: string
  path?: string
  type?: 'website' | 'article'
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
}: SocialMetadataInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
  return {
    openGraph: {
      type,
      locale: 'en_US',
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
