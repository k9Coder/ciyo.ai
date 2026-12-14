import { SITE_URL } from './metadata'

export type Locale = 'en' | 'he'

/** English paths that also have a Hebrew page under `app/he`. Add a path here when its page is translated. */
export const HEBREW_PATHS: readonly string[] = [
  '/',
  '/nora',
  '/nora/barbershops',
  '/nora/beauty-clinics',
  '/nora/studios',
  '/pretzel',
  '/product',
  '/solutions',
  '/solutions/healthcare',
  '/solutions/legal',
  '/solutions/fintech',
  '/solutions/engineering',
  '/pricing',
  '/security',
]

/** Both languages side by side, so a copy change is always made next to its translation. */
export function translator(locale: Locale) {
  return <T>(en: T, he: T): T => (locale === 'he' ? he : en)
}

export function localeFromPath(pathname: string): Locale {
  return pathname === '/he' || pathname.startsWith('/he/') ? 'he' : 'en'
}

/** The English path of a page: `/he/nora` -> `/nora`. */
export function stripLocale(pathname: string): string {
  return localeFromPath(pathname) === 'he' ? pathname.slice('/he'.length) || '/' : pathname
}

export function hasHebrew(href: string): boolean {
  return HEBREW_PATHS.includes(href.split('#')[0]!)
}

/** An English link in the reader's language. Pages without a Hebrew version keep their English link. */
export function localizedPath(href: string, locale: Locale): string {
  if (locale === 'en' || !hasHebrew(href)) return href
  return href === '/' || href.startsWith('/#') ? `/he${href.slice(1)}` : `/he${href}`
}

/** Where the header's language switch goes: the same page, or the Hebrew home if it is English only. */
export function switchPath(pathname: string): string {
  const page = hasHebrew(stripLocale(pathname)) ? stripLocale(pathname) : '/'
  return localeFromPath(pathname) === 'he' ? page : localizedPath(page, 'he')
}

/** `alternates.languages` (hreflang) for a page that exists in both languages. */
export function languageAlternates(path: string) {
  const en = `${SITE_URL}${path}`
  return { en, he: `${SITE_URL}${localizedPath(path, 'he')}`, 'x-default': en }
}
