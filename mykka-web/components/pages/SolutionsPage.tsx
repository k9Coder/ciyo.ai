import Link from 'next/link'
import { localizedPath, translator, type Locale } from '@/lib/i18n'
import { INDUSTRY_SLUGS, industries } from '@/lib/industries'

export function SolutionsPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const all = industries(locale)
  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-brand">{t('Solutions', 'פתרונות')}</p>
        <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-ink">{t('AI DLP by Industry', 'הגנה לפי תחום')}</h1>
        <p className="mx-auto mb-6 max-w-lg text-[16px] text-muted">
          {t(
            'Every industry has different data to protect. Pretzel ships with starter templates for each — activate in one click, then configure exactly what to catch.',
            'לכל תחום יש מידע אחר להגן עליו. מתחילים מכללים מוכנים לתחום שלכם, ואז קובעים בדיוק מה לתפוס.',
          )}
        </p>
        <p className="mx-auto mb-16 max-w-2xl text-[14px] text-muted">
          {t(
            "AI data loss prevention requirements differ significantly by regulatory environment. Healthcare teams need PHI detection. Legal teams need privilege protection. Financial services teams need card-data and MNPI controls. Engineering teams need entropy-based credential detection. Pretzel's policy engine covers all of these through custom keyword, pattern, and entropy rules — describe what you need to the Console AI assistant, or write the rules yourself, then scope them by team.",
            'בהגדרה הראשונית אפשר לבחור עברית ואת האזור ישראל, ולקבל כללים לתעודת זהות, לח.פ., לפרטי בנק ולמונחים מקצועיים בעברית. אחר כך מוסיפים כללים משלכם, או מתארים לעוזר בקונסולה מה צריך, וקובעים על איזה צוות כל כלל חל.',
          )}
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {INDUSTRY_SLUGS.map((slug) => (
            <Link key={slug} href={localizedPath(`/solutions/${slug}`, locale)}
              className="rounded-2xl border border-line bg-surface p-7 text-start transition hover:border-brand hover:-translate-y-1">
              <span className="mb-3 block text-3xl">{all[slug].icon}</span>
              <h2 className="mb-2 text-[18px] font-bold text-ink">{all[slug].name}</h2>
              <p className="text-[13px] text-muted">{all[slug].card}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
