import { FAQ } from '@/components/sections/FAQ'
import { translator, type Locale } from '@/lib/i18n'
import { securityFaq, securityPoints } from '@/lib/security-content'

export function SecurityPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  return (
    <div className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-brand">{t('Security & Trust', 'אבטחה ואמון')}</p>
        <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-ink">{t('How We Handle Your Data', 'איך אנחנו מטפלים במידע שלכם')}</h1>
        <p className="mb-16 text-[16px] text-muted">{t('CISOs ask hard questions. Here are honest answers.', 'מנהלי אבטחה שואלים שאלות קשות. הנה תשובות כנות.')}</p>
        <div className="space-y-4">
          {securityPoints(locale).map(({ icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-line bg-surface p-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">{icon}</span>
                <h2 className="text-[17px] font-bold text-ink">{title}</h2>
              </div>
              <p className="text-[14px] leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
        <FAQ title={t('Questions IT asks us', 'שאלות ששואלים אותנו ב-IT')} items={securityFaq(locale)} />
      </div>
    </div>
  )
}
