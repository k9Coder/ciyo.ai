'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ChevronDown, Code, CreditCard, Download, Globe, Menu, Scale, Stethoscope, X, type LucideIcon } from 'lucide-react'
import { APP_URL, PRETZEL_VISIBLE } from '@/lib/config'
import { noraCta, primaryCta } from '@/lib/cta'
import { env } from '@/lib/env'
import { localeFromPath, localizedPath, stripLocale, switchPath, translator, type Locale } from '@/lib/i18n'
import { LocaleLink } from './LocaleLink'
import { MykkaLogo } from './MykkaLogo'
import { ThemeToggle } from './ThemeToggle'

const solutions = (locale: Locale): Array<{ Icon: LucideIcon; name: string; blurb: string; href: string }> => {
  const t = translator(locale)
  return [
    { Icon: Scale, name: t('Legal', 'משפטים'), blurb: t('Client data and privileged text', 'מידע על לקוחות וטקסט חסוי'), href: '/solutions/legal' },
    { Icon: Stethoscope, name: t('Healthcare', 'בריאות'), blurb: t('Patient records and IDs', 'רשומות מטופלים ומזהים'), href: '/solutions/healthcare' },
    { Icon: CreditCard, name: t('Finance', 'פיננסים'), blurb: t('Card, account and deal data', 'כרטיסים, חשבונות ועסקאות'), href: '/solutions/fintech' },
    { Icon: Code, name: t('Engineering', 'פיתוח'), blurb: t('Keys, tokens and source code', 'מפתחות, טוקנים וקוד מקור'), href: '/solutions/engineering' },
  ]
}

// Nora only while Pretzel is hidden. Otherwise both products, then Pretzel's own pages.
const navItems = (locale: Locale): Array<{ href: string; label: string; menu?: boolean }> => {
  const t = translator(locale)
  if (!PRETZEL_VISIBLE) {
    return [
      { href: '/nora',    label: t('Nora', 'נורה') },
      { href: '/pricing', label: t('Pricing', 'מחירים') },
    ]
  }
  return [
    { href: '/pretzel',   label: 'Pretzel' },
    { href: '/nora',      label: t('Nora', 'נורה') },
    { href: '/product',   label: t('Product', 'המוצר') },
    { href: '/solutions', label: t('Solutions', 'פתרונות'), menu: true },
    { href: '/pricing',   label: t('Pricing', 'מחירים') },
    { href: '/security',  label: t('Security', 'אבטחה') },
  ]
}

// The current section gets an underline, as in the design.
function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [solOpen, setSolOpen] = useState(false)
  const path = usePathname()
  const locale = localeFromPath(path)
  const pathname = stripLocale(path)
  const t = translator(locale)
  const NAV = navItems(locale)
  const SOLUTIONS = solutions(locale)
  // On Nora's page the header points at Nora; elsewhere it has Pretzel's actions, unless Pretzel is hidden.
  const onNora = !PRETZEL_VISIBLE || isActive(pathname, '/nora')
  const cta = onNora ? noraCta(locale) : primaryCta(locale)

  const linkClass = (href: string) =>
    `flex items-center gap-1.5 px-2.5 py-1.5 transition-colors hover:text-ink ${isActive(pathname, href) ? 'text-ink shadow-[inset_0_-2px_0_var(--ink)]' : 'text-muted'}`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4 py-3.5 sm:px-6 md:gap-6">
        <Link href={localizedPath('/', locale)} className="flex items-center gap-[9px] text-ink">
          <MykkaLogo />
          <span className="text-[19px] font-bold tracking-[-0.03em]">mykka</span>
          {env.NEXT_PUBLIC_ENV === 'staging' && (
            <span className="rounded px-1.5 py-0.5 text-[9px] font-bold tracking-wider bg-amber-500 text-white">
              STAGING
            </span>
          )}
        </Link>

        <nav className="hidden flex-1 items-center gap-1 text-[15px] md:flex">
          {NAV.map(({ href, label, menu }) => menu ? (
            <div key={href} className="relative"
              onMouseEnter={() => setSolOpen(true)} onMouseLeave={() => setSolOpen(false)}
              onFocus={() => setSolOpen(true)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setSolOpen(false) }}
              onKeyDown={(e) => { if (e.key === 'Escape') setSolOpen(false) }}>
              <LocaleLink href={href} locale={locale} className={linkClass(href)}>
                {label}<ChevronDown size={12} aria-hidden="true" className="text-muted" />
              </LocaleLink>
              {solOpen && (
                <div className="absolute start-0 top-full z-30 pt-2">
                  <div className="flex min-w-[260px] flex-col rounded-token border border-line bg-surface p-2 shadow-(--shadow)">
                    {SOLUTIONS.map(({ Icon, name, blurb, href: to }) => (
                      <Link key={to} href={localizedPath(to, locale)} onClick={() => setSolOpen(false)}
                        className="flex items-start gap-3 rounded-[calc(var(--r)-6px)] px-3 py-2.5 text-ink hover:bg-fill">
                        <Icon size={20} strokeWidth={1.5} className="mt-px shrink-0" aria-hidden="true" />
                        <span className="flex flex-col gap-0.5">
                          <span className="text-[15px] font-medium">{name}</span>
                          <span className="text-[13px] text-muted">{blurb}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <LocaleLink key={href} href={href} locale={locale} className={linkClass(href)}>{label}</LocaleLink>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2.5 md:ms-0">
          <Link href={switchPath(path)} lang={locale === 'he' ? 'en' : 'he'} hrefLang={locale === 'he' ? 'en' : 'he'}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-btn border border-line bg-surface px-3 py-1.5 text-[15px] text-ink transition-colors hover:border-ink">
            <Globe size={16} aria-hidden="true" className="hidden sm:block" />
            {locale === 'he' ? 'English' : 'עברית'}
          </Link>
          <div className="hidden sm:block"><ThemeToggle /></div>
          {!onNora && (<>
          <Link href="/download"
            className={`hidden items-center gap-1.5 whitespace-nowrap px-2 py-1.5 text-[15px] transition-colors hover:text-ink md:flex ${isActive(pathname, '/download') ? 'text-ink shadow-[inset_0_-2px_0_var(--ink)]' : 'text-muted'}`}>
            <Download size={16} aria-hidden="true" />
            {t('Download', 'הורדה')}
          </Link>
          <a href={APP_URL}
            className="hidden whitespace-nowrap px-2 py-1.5 text-[15px] text-muted transition-colors hover:text-ink md:inline">
            {t('Sign in', 'כניסה')}
          </a>
          </>)}
          {cta.href.startsWith('https://') ? (
            <a href={cta.href} target="_blank" rel="noopener noreferrer"
              className="whitespace-nowrap rounded-btn bg-btn px-3 py-[9px] text-[15px] sm:px-4 font-medium text-btn-fg transition-opacity hover:opacity-90">
              {cta.label}
            </a>
          ) : (
            <Link href={cta.href}
              className="whitespace-nowrap rounded-btn bg-btn px-3 py-[9px] text-[15px] sm:px-4 font-medium text-btn-fg transition-opacity hover:opacity-90">
              {cta.label}
            </Link>
          )}
          <button type="button" className="-mx-2.5 -my-1 flex h-11 w-10 shrink-0 items-center justify-center md:hidden" onClick={() => setOpen(!open)} aria-label={t('Toggle menu', 'תפריט')} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-6 py-4 md:hidden">
          {NAV.map(({ href, label, menu }) => (
            <div key={href}>
              <LocaleLink href={href} locale={locale} onClick={() => setOpen(false)}
                className={`block py-2 text-[15px] hover:text-ink ${isActive(pathname, href) ? 'text-ink' : 'text-muted'}`}>
                {label}
              </LocaleLink>
              {menu && SOLUTIONS.map(({ name, href: to }) => (
                <Link key={to} href={localizedPath(to, locale)} onClick={() => setOpen(false)}
                  className="block py-1.5 ps-4 text-[14px] text-muted hover:text-ink">
                  {name}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex py-2 sm:hidden"><ThemeToggle /></div>
          {PRETZEL_VISIBLE && (<>
          <LocaleLink href="/download" locale={locale} onClick={() => setOpen(false)}
            className="block py-2 text-[15px] text-muted hover:text-ink">
            {t('Download', 'הורדה')}
          </LocaleLink>
          <a href={APP_URL} onClick={() => setOpen(false)}
            className="mt-2 block border-t border-line pt-3 text-[15px] font-medium text-ink">
            {t('Sign in to Console', 'כניסה לקונסולה')}
          </a>
          </>)}
        </div>
      )}
    </header>
  )
}
