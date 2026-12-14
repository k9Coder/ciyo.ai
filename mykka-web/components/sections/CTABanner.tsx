import Link from 'next/link'
import { IS_PILOT_MODE } from '@/lib/config'
import { pilotTerms, primaryCta } from '@/lib/cta'
import { localizedPath, translator, type Locale } from '@/lib/i18n'

export function CTABanner({ locale = 'en' }: { locale?: Locale }) {
  const t = translator(locale)
  const cta = primaryCta(locale)
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-7 rounded-[calc(var(--r)+6px)] bg-fill px-8 py-14 md:px-12">
        <div className="flex max-w-[620px] flex-col gap-3">
          <h2 className="m-0 text-[clamp(28px,3.2vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]">
            {IS_PILOT_MODE
              ? t("Join the pilot. Roll it out when you're ready.", 'מצטרפים לפיילוט. פורסים כשמוכנים.')
              : t("Install it for a few people today. Roll it out when you're ready.", 'מתקינים היום לכמה אנשים. פורסים כשמוכנים.')}
          </h2>
          <span className="text-[16px] text-muted">
            {IS_PILOT_MODE && <>{t('Free during the pilot', 'חינם בתקופת הפיילוט')}: {pilotTerms(locale)}. </>}
            <Link href={localizedPath('/security', locale)} className="text-ink underline underline-offset-[3px]">{t('Read how we handle data', 'איך אנחנו מטפלים במידע')}</Link>.
          </span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href={cta.href}
            className="whitespace-nowrap rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
            {cta.label}
          </Link>
          <Link href="mailto:hello@mykka.ai?subject=Enterprise enquiry"
            className="whitespace-nowrap rounded-btn bg-surface px-[22px] py-[13px] text-[16px] text-ink">
            {t('Talk to us', 'דברו איתנו')}
          </Link>
        </div>
      </div>
    </section>
  )
}
