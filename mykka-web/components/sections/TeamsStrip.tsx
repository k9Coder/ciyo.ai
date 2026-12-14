import Link from 'next/link'
import { Code, CreditCard, Scale, Stethoscope, type LucideIcon } from 'lucide-react'
import { localizedPath, translator, type Locale } from '@/lib/i18n'
import { H2 } from './H2'

// Slugs match app/solutions/[industry] (finance is the "fintech" page).
function industries(locale: Locale): Array<{ Icon: LucideIcon; name: string; blurb: string; slug: string }> {
  const t = translator(locale)
  return [
    { Icon: Scale, name: t('Legal', 'משפטים'), blurb: t('Client data, privileged text', 'מידע על לקוחות, טקסט חסוי'), slug: 'legal' },
    { Icon: Stethoscope, name: t('Healthcare', 'בריאות'), blurb: t('Patient records, IDs', 'רשומות מטופלים, מזהים'), slug: 'healthcare' },
    { Icon: CreditCard, name: t('Finance', 'פיננסים'), blurb: t('Cards, accounts, deals', 'כרטיסים, חשבונות, עסקאות'), slug: 'fintech' },
    { Icon: Code, name: t('Engineering', 'פיתוח'), blurb: t('Keys, tokens, source code', 'מפתחות, טוקנים, קוד מקור'), slug: 'engineering' },
  ]
}

export function TeamsStrip({ locale = 'en' }: { locale?: Locale }) {
  const t = translator(locale)
  return (
    <section className="mx-auto grid max-w-[1200px] items-start gap-12 px-6 py-24 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <H2>{t("Built for teams that handle other people's data", 'לצוותים שמחזיקים מידע של אחרים')}</H2>
        <Link href={localizedPath('/solutions', locale)} className="text-[16px] text-ink underline underline-offset-4">{t('All solutions', 'כל הפתרונות')}</Link>
      </div>
      <div className="flex flex-col">
        {industries(locale).map(({ Icon, name, blurb, slug }) => (
          <Link key={slug} href={localizedPath(`/solutions/${slug}`, locale)}
            className="flex justify-between gap-4 border-b border-line py-[18px] text-ink transition-colors hover:text-brand">
            <span className="flex items-center gap-3 text-[19px] font-medium">
              <Icon size={22} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />{name}
            </span>
            <span className="text-[15px] text-muted">{blurb}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
