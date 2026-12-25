'use client'
import Link from 'next/link'
import { CookieSettingsButton } from '@/components/CookieConsent'
import { DESKTOP_DOWNLOADS_ENABLED, DISCORD_URL, PRETZEL_VISIBLE } from '@/lib/config'
import { noraCta } from '@/lib/cta'
import { translator, type Locale } from '@/lib/i18n'
import { NORA_BUSINESS_SLUGS, noraBusinesses } from '@/lib/nora-business'
import { LocaleLink } from './LocaleLink'
import { useLocale } from './LocaleRoot'

type FooterLink = readonly [label: string, href: string]

function footerLinks(locale: Locale): ReadonlyArray<readonly [group: string, links: readonly FooterLink[]]> {
  const t = translator(locale)
  const nora = noraCta(locale)
  if (!PRETZEL_VISIBLE) {
    return [
      [t('Nora', 'נורה'), [[t('Overview', 'סקירה'), '/nora'], [t('Pricing', 'מחירים'), '/pricing'], [t('Watch the video', 'לצפייה בסרטון'), '/nora#video'], [t("What's new", 'מה חדש'), '/nora#new'], [nora.label, nora.href]]],
      [t('Nora for', 'נורה לעסקים'), NORA_BUSINESS_SLUGS.map((slug) => [noraBusinesses(locale)[slug].name, `/nora/${slug}`] as const)],
      [t('Company', 'החברה'), [[t('Contact', 'יצירת קשר'), 'mailto:hello@mykka.ai']]],
    ]
  }
  return [
    ['Pretzel', [[t('Overview', 'סקירה'), '/pretzel'], [t('Browser extension', 'תוסף לדפדפן'), '/product#extension'], [t('Desktop app', 'אפליקציה למחשב'), '/product#desktop'], [t('Admin console', 'קונסולת ניהול'), '/product#console'], [t('Assistant', 'עוזר'), '/product#assistant']]],
    [t('Nora', 'נורה'), [[t('Overview', 'סקירה'), '/nora'], [t('Watch the video', 'לצפייה בסרטון'), '/nora#video'], [t("What's new", 'מה חדש'), '/nora#new'], [nora.label, nora.href]]],
    [t('Solutions', 'פתרונות'), [[t('Legal', 'משפטים'), '/solutions/legal'], [t('Healthcare', 'בריאות'), '/solutions/healthcare'], [t('Finance', 'פיננסים'), '/solutions/fintech'], [t('Engineering', 'פיתוח'), '/solutions/engineering']]],
    // About and Blog are not in the design's footer; they stay so those pages remain linked from every page.
    [t('Company', 'החברה'), [[t('Pricing', 'מחירים'), '/pricing'], [t('Security', 'אבטחה'), '/security'], [t('About', 'אודות'), '/about'], [t('Blog', 'בלוג'), '/blog'], [t('Contact', 'יצירת קשר'), 'mailto:hello@mykka.ai']]],
    [t('Docs', 'מדריכים'), [
      [t('Getting started', 'צעדים ראשונים'), '/product'],
      ['Chrome Enterprise', '/download#enterprise'],
      [t('Security architecture', 'ארכיטקטורת אבטחה'), '/security'],
      ...(DESKTOP_DOWNLOADS_ENABLED ? [[t('Desktop install', 'התקנה במחשב'), '/download'] as const] : []),
    ]],
  ]
}

export function Footer() {
  const locale = useLocale()
  const t = translator(locale)
  const links = footerLinks(locale)
  const discordGroup = t('Company', 'החברה')
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pb-9 pt-12">
        <div className="grid grid-cols-2 gap-7 md:grid-cols-5">
          {links.map(([group, items]) => (
            <div key={group} className="flex flex-col md:gap-[9px]">
              <p className="m-0 text-[14px] font-semibold text-ink">{group}</p>
              {items.map(([label, href]) => href.startsWith('https://') ? (
                <a key={`${label}-${href}`} href={href} target="_blank" rel="noopener noreferrer"
                  className="py-2.5 text-[14px] text-muted transition-colors hover:text-ink md:py-0">
                  {label}
                </a>
              ) : (
                <LocaleLink key={`${label}-${href}`} href={href} locale={locale}
                  className="py-2.5 text-[14px] text-muted transition-colors hover:text-ink md:py-0">
                  {label}
                </LocaleLink>
              ))}
              {group === discordGroup && (
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 py-2.5 text-[14px] text-ink md:py-0">
                  <span className="size-[7px] rounded-full bg-[#5865F2]" aria-hidden="true" />
                  {t('Discord community', 'קהילת Discord')} ↗
                </a>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-[13px] text-muted">
          <span>mykka.ai · {PRETZEL_VISIBLE ? t('Pretzel and Nora', 'Pretzel ונורה') : t('Nora', 'נורה')} · © {new Date().getFullYear()}</span>
          <div className="flex flex-wrap items-center gap-x-5 md:gap-y-5 [&>*]:py-2.5 md:[&>*]:py-0">
            <LocaleLink locale={locale} href="/privacy" className="hover:text-ink">{t('Privacy', 'פרטיות')}</LocaleLink>
            <LocaleLink locale={locale} href="/terms" className="hover:text-ink">{t('Terms', 'תנאי שימוש')}</LocaleLink>
            <Link href="/accessibility" className="hover:text-ink">{t('Accessibility', 'נגישות')}</Link>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  )
}
