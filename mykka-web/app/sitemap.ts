import { HEBREW_PATHS, languageAlternates } from '@/lib/i18n'
import { NORA_BUSINESS_SLUGS } from '@/lib/nora-business'
import { getAllPosts } from '@/lib/posts'
import { isListed } from '@/lib/pretzel-paths'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // Static routes with approximate last-modified dates to avoid unnecessary recrawling.
  // Update the date here when a page's content changes significantly.
  const staticRoutes: Array<{ url: string; lastModified: Date }> = [
    { url: 'https://mykka.ai/',                              lastModified: new Date('2026-12-14') },
    { url: 'https://mykka.ai/pretzel',                       lastModified: new Date('2026-12-14') },
    { url: 'https://mykka.ai/nora',                          lastModified: new Date('2026-12-14') },
    ...NORA_BUSINESS_SLUGS.map((slug) => ({ url: `https://mykka.ai/nora/${slug}`, lastModified: new Date('2026-12-14') })),
    { url: 'https://mykka.ai/product',                       lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/download',                      lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/pricing',                       lastModified: new Date('2026-12-14') },
    { url: 'https://mykka.ai/solutions',                     lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/solutions/healthcare',          lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/solutions/legal',               lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/solutions/fintech',             lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/solutions/engineering',         lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/security',                      lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/about',                         lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/blog',                          lastModified: new Date('2026-07-08') },
    { url: 'https://mykka.ai/themis',                        lastModified: new Date('2026-10-03') },
    { url: 'https://mykka.ai/privacy',                       lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/terms',                         lastModified: new Date('2026-12-06') },
    { url: 'https://mykka.ai/accessibility',                 lastModified: new Date('2026-06-08') },
  ]

  const posts = (isListed('/blog') ? getAllPosts() : []).map(p => ({
    url: `https://mykka.ai/blog/${p.slug}`,
    lastModified: new Date(p.date),
  }))

  // Pages in both languages are listed once per language, each pointing at the other.
  const bilingual = HEBREW_PATHS.filter((path) => isListed(path)).map((path) => ({ path, languages: languageAlternates(path) }))
  const english = staticRoutes.filter((route) => isListed(new URL(route.url).pathname)).map((route) => {
    const languages = bilingual.find((b) => b.languages.en === route.url)?.languages
    return languages ? { ...route, alternates: { languages } } : route
  })
  const hebrew = bilingual.map(({ languages }) => ({
    url: languages.he,
    lastModified: new Date('2026-12-14'),
    alternates: { languages },
  }))

  return [...english, ...hebrew, ...posts]
}
