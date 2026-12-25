import { noraPlanHref } from '@/lib/cta'
import { translator, type Locale } from '@/lib/i18n'
import { NORA_PILOT_ACTIVE, noraPilotOffer, noraPlans } from '@/lib/nora-pricing'

export function NoraPlans({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const pilot = noraPilotOffer(locale)
  return (
    <div className="flex flex-col gap-6">
      {NORA_PILOT_ACTIVE && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-token border border-brand bg-brand-soft px-6 py-5">
          <div className="flex flex-col gap-1.5">
            <span className="self-start rounded-btn bg-surface px-2.5 py-1 font-mono text-[12px] font-medium text-brand">
              {pilot.badge}
            </span>
            <p className="m-0 text-[19px] font-semibold leading-[1.3]">{pilot.headline}</p>
            <p className="m-0 text-[15px] text-muted">{pilot.body}</p>
          </div>
          <a
            href={noraPlanHref(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-btn bg-btn px-5 py-3 text-[15px] font-medium text-btn-fg transition-opacity hover:opacity-90"
          >
            {t('Claim a pilot spot', 'לשריון מקום בפיילוט')}
          </a>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-3">
        {noraPlans(locale).map(({ id, name, price, pilotPrice, recommended, forWhom, includes, features }) => (
          <div
            key={id}
            className={`flex flex-col gap-4 rounded-token border bg-surface p-6 ${recommended ? 'border-brand ring-1 ring-brand' : 'border-line'}`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="m-0 text-[21px] font-semibold">{name}</h3>
              {recommended && (
                <span className="rounded-btn bg-brand-soft px-2.5 py-1 font-mono text-[12px] font-medium text-brand">
                  {t('Recommended', 'המומלצת')}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <p className="m-0 flex flex-wrap items-baseline gap-2.5">
                {NORA_PILOT_ACTIVE ? (
                  <>
                    <span dir="ltr" className="text-[40px] font-semibold leading-none tracking-[-0.03em]">
                      ₪{pilotPrice}
                    </span>
                    <span dir="ltr" className="text-[19px] text-muted line-through">
                      ₪{price}
                    </span>
                  </>
                ) : (
                  <span dir="ltr" className="text-[40px] font-semibold leading-none tracking-[-0.03em]">
                    ₪{price}
                  </span>
                )}
                <span className="text-[14px] text-muted">{t('a month + VAT', 'לחודש + מע״מ')}</span>
              </p>
              {NORA_PILOT_ACTIVE && (
                <p className="m-0 text-[13px] font-medium text-brand">
                  {t('14-day free trial · founder price locked for 6 months', '14 יום חינם · מחיר השקה נעול ל-6 חודשים')}
                </p>
              )}
            </div>

            <p className="m-0 text-[15px] leading-[1.5] text-muted">{forWhom}</p>

            <div className="flex flex-1 flex-col gap-2.5 border-t border-line pt-4">
              {includes && <p className="m-0 text-[15px] font-medium">{includes}</p>}
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.45]">
                {features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span className="text-brand" aria-hidden="true">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={noraPlanHref(locale, name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(`Start 14-day free trial on ${name}`, `להתחיל 14 יום חינם בחבילת ${name}`)}
              className="rounded-btn bg-btn px-5 py-3 text-center text-[15px] font-medium text-btn-fg transition-opacity hover:opacity-90"
            >
              {NORA_PILOT_ACTIVE ? t('Start 14-day free trial', 'להתחיל 14 יום חינם') : t('Get started', 'להתחיל')}
            </a>
          </div>
        ))}
      </div>

      <p className="m-0 text-[15px] text-muted">
        {t(
          'No setup fee and no commitment. Prices are per business and do not include VAT. Running a chain with 4+ staff? Contact us.',
          'בלי דמי הקמה ובלי התחייבות. המחירים הם לעסק ולא כוללים מע״מ. רשת עם 4+ אנשי צוות? דברו איתנו.',
        )}
      </p>
    </div>
  )
}
