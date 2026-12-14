import { FAQ } from '@/components/sections/FAQ'
import { NoraPlans } from '@/components/sections/NoraPlans'
import { translator, type Locale } from '@/lib/i18n'
import { noraPricingFaq } from '@/lib/nora-pricing'

export function NoraPricingPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-[72px]">
      <div className="flex flex-col gap-3.5">
        <p className="m-0 text-[14px] text-brand">{t('Nora pricing', 'המחירים של נורה')}</p>
        <h1 className="m-0 text-[clamp(38px,5vw,56px)] font-semibold leading-[1.05] tracking-[-0.035em]">
          {t('Clear monthly prices. No setup fee.', 'מחירים חודשיים ברורים. בלי דמי הקמה.')}
        </h1>
        <p className="m-0 max-w-[640px] text-[19px] leading-[1.5] text-muted">
          {t('Pick the package that fits how your business works.', 'בוחרים את החבילה שמתאימה לאיך שהעסק שלכם עובד.')}
        </p>
      </div>
      <NoraPlans locale={locale} />
      <div className="w-full max-w-[800px]">
        <FAQ title={t('Common questions', 'שאלות נפוצות')} items={noraPricingFaq(locale)} />
      </div>
    </div>
  )
}
