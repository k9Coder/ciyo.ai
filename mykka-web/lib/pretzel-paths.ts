import { PRETZEL_VISIBLE } from './config'

/**
 * Pages that only sell or explain Pretzel, with everything under them. They redirect home while Pretzel
 * is hidden. About and the blog are here because their content is about Pretzel.
 */
export const PRETZEL_MARKETING_PATHS = ['/pretzel', '/product', '/solutions', '/about', '/blog', '/feed.xml', '/themis'] as const

/** Still open to people who already use Pretzel (the console and desktop app link here), but not listed. */
export const PRETZEL_SUPPORT_PATHS = ['/download', '/security'] as const

const under = (path: string, roots: readonly string[]) => roots.some((r) => path === r || path.startsWith(`${r}/`))

/** Whether a page belongs in menus and the sitemap. */
export function isListed(path: string, visible = PRETZEL_VISIBLE): boolean {
  return visible || !under(path, [...PRETZEL_MARKETING_PATHS, ...PRETZEL_SUPPORT_PATHS])
}

/** Temporary redirects, so browsers and search engines don't treat them as permanent. */
export function pretzelRedirects(visible = PRETZEL_VISIBLE) {
  if (visible) return []
  return PRETZEL_MARKETING_PATHS.flatMap((p) => [
    { source: `${p}/:path*`, destination: '/', permanent: false },
    { source: `/he${p}/:path*`, destination: '/he', permanent: false },
  ])
}
