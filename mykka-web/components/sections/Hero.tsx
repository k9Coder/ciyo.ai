import Link from 'next/link'
import { DESKTOP_DOWNLOADS_ENABLED, IS_PILOT_MODE } from '@/lib/config'
import { pilotTerms, primaryCta } from '@/lib/cta'
import { translator, type Locale } from '@/lib/i18n'
import { HeroDemo } from './HeroDemo'

export function Hero({ locale = 'en' }: { locale?: Locale }) {
  const t = translator(locale)
  const cta = primaryCta(locale)
  return (
    <section id="top" className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-16 pt-[72px] lg:grid-cols-2">
      <div className="flex flex-col gap-[22px]">
        <div className="flex items-center gap-2 font-mono text-[13px] text-brand">
          <span className="size-[7px] rounded-full bg-brand" />
          {DESKTOP_DOWNLOADS_ENABLED
            ? t('Pretzel by mykka.ai · ChatGPT, Claude and Gemini · browser and desktop', 'Pretzel מבית mykka.ai · לדפדפן ולמחשב')
            : t('Pretzel by mykka.ai · ChatGPT, Claude and Gemini · Chrome and Edge', 'Pretzel מבית mykka.ai · ל-Chrome ול-Edge')}
        </div>
        <h1 className="m-0 text-balance text-[clamp(40px,5.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          {t('Let your team use AI. Keep client data out of it.', 'תנו לצוות לעבוד עם AI. בלי המידע של הלקוחות.')}
        </h1>
        <p className="m-0 max-w-[540px] text-pretty text-[19px] leading-[1.5] text-muted">
          {t(
            "Pretzel checks every prompt before it's sent and catches personal data, passwords and code. It offers to remove them, so people can keep working. Detection runs on the device.",
            'Pretzel בודק כל פרומפט לפני שהוא נשלח ותופס פרטים אישיים, סיסמאות וקוד. הוא מציע להסיר אותם, כדי שאפשר יהיה להמשיך לעבוד. הזיהוי רץ על המכשיר.',
          )}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link href={cta.href}
            className="whitespace-nowrap rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
            {cta.label}
          </Link>
          <a href="#video"
            className="whitespace-nowrap rounded-btn bg-fill px-[22px] py-[13px] text-[16px] text-ink">
            {t('Watch how it works', 'לצפייה בהדגמה')}
          </a>
        </div>
        <div className="text-[14px] text-muted">
          {IS_PILOT_MODE ? t(`Pilot: free, ${pilotTerms('en')}.`, `פיילוט: חינם, ${pilotTerms('he')}.`) : t('No proxy or network changes. No credit card.', 'בלי פרוקסי ובלי שינויים ברשת. בלי כרטיס אשראי.')}
        </div>
      </div>

      <HeroDemo locale={locale} />
    </section>
  )
}
