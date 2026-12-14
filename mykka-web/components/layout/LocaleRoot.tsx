'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { localeFromPath, type Locale } from '@/lib/i18n'

/** The language of the current page, from its path. */
export function useLocale(): Locale {
  return localeFromPath(usePathname())
}

// Puts lang and dir in the served HTML around everything on the page. LocaleScript sets them on <html>
// before first paint; the effect keeps <html> in step when a link changes the language without a reload.
export function LocaleRoot({ children }: { children: React.ReactNode }) {
  const locale = useLocale()
  const dir = locale === 'he' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [locale, dir])

  return <div lang={locale} dir={dir}>{children}</div>
}
