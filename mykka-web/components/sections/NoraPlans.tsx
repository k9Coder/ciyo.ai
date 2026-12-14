import { noraCta } from '@/lib/cta'
import { NORA_CONTACT, NORA_LIVE } from '@/lib/config'
import { translator, type Locale } from '@/lib/i18n'
import { noraPlans } from '@/lib/nora-pricing'

export function NoraPlans({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {noraPlans(locale).map(({ id, name, price, forWhom, includes, features }) => (
          <div key={id} className="flex flex-col gap-4 rounded-token border border-line bg-surface p-6">
            <h3 className="m-0 text-[21px] font-semibold">{name}</h3>
            <p className="m-0 flex items-baseline gap-2">
              <span dir="ltr" className="text-[40px] font-semibold leading-none tracking-[-0.03em]">₪{price}</span>
              <span className="text-[14px] text-muted">{t('a month + VAT', 'לחודש + מע״מ')}</span>
            </p>
            <p className="m-0 text-[15px] leading-[1.5] text-muted">{forWhom}</p>
            <div className="flex flex-1 flex-col gap-2.5 border-t border-line pt-4">
              {includes && <p className="m-0 text-[15px] font-medium">{includes}</p>}
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] leading-[1.45]">
                {features.map((f) => (
                  <li key={f} className="flex gap-2.5"><span className="text-brand" aria-hidden="true">✓</span>{f}</li>
                ))}
              </ul>
            </div>
            <a href={NORA_LIVE ? noraCta(locale).href : `${NORA_CONTACT}%20-%20${id}`}
              aria-label={t(`Get started with ${name}`, `להתחיל עם חבילת ${name}`)}
              className="rounded-btn bg-btn px-5 py-3 text-center text-[15px] font-medium text-btn-fg transition-opacity hover:opacity-90">
              {t('Get started', 'להתחיל')}
            </a>
          </div>
        ))}
      </div>
      <p className="m-0 text-[15px] text-muted">{t('No setup fee. Prices are per business and do not include VAT.', 'בלי דמי הקמה. המחירים הם לעסק ולא כוללים מע״מ.')}</p>
    </div>
  )
}
