import Link from 'next/link'
import { primaryCta } from '@/lib/cta'
import { localizedPath, translator, type Locale } from '@/lib/i18n'
import { industries, type IndustrySlug } from '@/lib/industries'

export function SolutionPage({ locale, industry }: { locale: Locale; industry: IndustrySlug }) {
  const t = translator(locale)
  const data = industries(locale)[industry]
  const cta = primaryCta(locale)
  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <Link href={localizedPath('/solutions', locale)} className="mb-8 inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-ink">
          {t('← All solutions', '→ כל הפתרונות')}
        </Link>
        <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-brand">{data.name}</p>
        <h1 className={`${data.stat ? 'mb-5' : 'mb-12'} text-5xl font-extrabold tracking-tight text-ink`}>{data.headline}</h1>

        {data.stat && <div className="mb-12 rounded-2xl border border-brand bg-brand-soft p-6 text-center">
          <span className="text-4xl font-extrabold text-ink">{data.stat.num}</span>
          <p className="mt-1 text-[13px] text-muted">{data.stat.label}</p>
          <p className="mt-1.5 text-[11px] text-muted">Source: {data.stat.source}</p>
        </div>}

        <h2 className="mb-3 text-xl font-bold text-ink">{t('The Problem', 'הבעיה')}</h2>
        <p className="mb-10 text-[15px] leading-relaxed text-muted">{data.problem}</p>

        <h2 className="mb-3 text-xl font-bold text-ink">{t('How Pretzel Helps', 'איך Pretzel עוזר')}</h2>
        <p className="mb-6 text-[15px] leading-relaxed text-muted">{data.solution}</p>

        <ul className="mb-12 space-y-3">
          {data.rules.map(r => (
            <li key={r} className="flex items-center gap-3 text-[14px] text-muted">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-soft text-[12px] text-brand" aria-hidden="true">✓</span>
              {r}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          <Link href={cta.href}
            className="rounded-xl bg-btn px-7 py-3 text-[14px] font-bold text-btn-fg transition hover:opacity-90">
            {cta.label}
          </Link>
          <Link href={data.ctaHref}
            className="rounded-xl border border-line bg-fill px-7 py-3 text-[14px] font-semibold text-ink transition hover:bg-line">
            {data.cta} {t('→', '←')}
          </Link>
        </div>
      </div>
    </div>
  )
}
