import Link from 'next/link'
import { hasHebrew, localizedPath, type Locale } from '@/lib/i18n'

interface Props extends Omit<React.ComponentProps<typeof Link>, 'href'> {
  href: string
  locale: Locale
}

// A menu link in the reader's language. On Hebrew pages, a page of this site that is still English only
// is marked "EN". The mark goes away once the page is added to HEBREW_PATHS.
export function LocaleLink({ href, locale, children, ...rest }: Props) {
  const englishOnly = locale === 'he' && href.startsWith('/') && !hasHebrew(href)
  return (
    <Link href={localizedPath(href, locale)} hrefLang={englishOnly ? 'en' : undefined} {...rest}>
      {children}
      {englishOnly && <span lang="en" className="ms-1 inline-block align-middle font-mono text-[10px] text-muted">EN</span>}
    </Link>
  )
}
