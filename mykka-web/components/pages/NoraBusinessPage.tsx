import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { WhatsAppPhone } from '@/components/hub/WhatsAppMock'
import { FAQ } from '@/components/sections/FAQ'
import { noraCta } from '@/lib/cta'
import { localizedPath, translator, type Locale } from '@/lib/i18n'
import { NORA_BUSINESS_SLUGS, noraBusinesses, type NoraBusinessSlug } from '@/lib/nora-business'
import { noraBusinessJsonLd } from '@/lib/nora-jsonld'
import { NORA_PILOT_ACTIVE, noraPlans } from '@/lib/nora-pricing'

const H2 = 'm-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]'

export function NoraBusinessPage({ locale, business }: { locale: Locale; business: NoraBusinessSlug }) {
  const t = translator(locale)
  const all = noraBusinesses(locale)
  const b = all[business]
  const cta = noraCta(locale)
  const plans = noraPlans(locale)
  return (
    <>
      <JsonLd data={noraBusinessJsonLd(locale, business)} />
      <section className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-16 pt-[56px] lg:grid-cols-2">
        <div className="flex flex-col gap-[22px]">
          <nav aria-label={t('Breadcrumb', 'מיקום באתר')} className="flex flex-wrap items-center gap-2 text-[14px] text-muted">
            <Link href={localizedPath('/nora', locale)} className="text-brand hover:underline">{t('Nora', 'נורה')}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{b.name}</span>
          </nav>
          <h1 className="m-0 text-balance text-[clamp(36px,4.6vw,54px)] font-semibold leading-[1.06] tracking-[-0.035em]">{b.headline}</h1>
          <p className="m-0 max-w-[560px] text-pretty text-[18px] leading-[1.55] text-muted">{b.answer}</p>
          <div className="flex flex-wrap gap-2.5">
            <a href={cta.href} target="_blank" rel="noopener noreferrer" className="rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">{cta.label}</a>
            <Link href={localizedPath('/nora#video', locale)} className="rounded-btn bg-fill px-[22px] py-[13px] text-[16px] text-ink">{t('Watch the video', 'לצפייה בסרטון')}</Link>
          </div>
        </div>
        <div className="flex min-w-0 justify-center"><WhatsAppPhone locale={locale} example={b.example} /></div>
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-16">
          <h2 className={H2}>{b.featuresTitle}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {b.features.map(({ title, body }) => (
              <div key={title} className="flex flex-col gap-2.5 rounded-token border border-line bg-surface p-7">
                <h3 className="m-0 text-[21px] font-semibold">{title}</h3>
                <p className="m-0 text-[16px] leading-[1.5] text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 pt-[72px]">
        <h2 className={H2}>{t('Which package fits', 'איזו חבילה מתאימה')}</h2>
        <ul className="m-0 flex list-none flex-col p-0">
          {plans.flatMap((plan) => b.plans.filter(({ id }) => id === plan.id).map(({ id, why }) => (
            <li key={id} className="grid gap-x-6 gap-y-1 border-t border-line py-5 last:border-b sm:grid-cols-[160px_220px_1fr] sm:items-baseline">
              <h3 className="m-0 text-[19px] font-semibold">{plan.name}</h3>
              <p className="m-0 text-[16px]">
                {NORA_PILOT_ACTIVE ? (
                  <>
                    <span dir="ltr" className="font-semibold">₪{plan.pilotPrice}</span>{' '}
                    <span dir="ltr" className="text-[14px] text-muted line-through">₪{plan.price}</span>{' '}
                  </>
                ) : (
                  <><span dir="ltr" className="font-semibold">₪{plan.price}</span>{' '}</>
                )}
                {t('a month + VAT', 'לחודש + מע״מ')}
              </p>
              <p className="m-0 text-[16px] text-muted">{why}</p>
            </li>
          )))}
        </ul>
        <Link href={localizedPath('/pricing', locale)} className="self-start text-[16px] text-brand hover:underline">
          {t('Compare all packages', 'להשוואה בין כל החבילות')} <span aria-hidden="true">{t('→', '←')}</span>
        </Link>
      </section>

      <div className="mx-auto max-w-[1200px] px-6 pb-[72px]">
        <div className="max-w-[800px]"><FAQ title={b.faqTitle} items={b.faq} /></div>
        <nav aria-label={t('Nora for other businesses', 'נורה לעסקים אחרים')} className="mt-12 flex flex-wrap items-center gap-3 text-[16px]">
          <span className="text-muted">{t('Nora also works for:', 'נורה מתאימה גם ל:')}</span>
          {NORA_BUSINESS_SLUGS.filter((s) => s !== business).map((s) => (
            <Link key={s} href={localizedPath(`/nora/${s}`, locale)} className="rounded-btn border border-line bg-surface px-4 py-2.5 hover:border-brand">{all[s].name}</Link>
          ))}
        </nav>
      </div>
    </>
  )
}
