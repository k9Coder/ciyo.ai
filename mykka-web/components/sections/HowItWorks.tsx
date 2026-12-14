import { DESKTOP_DOWNLOADS_ENABLED } from '@/lib/config'
import { translator, type Locale } from '@/lib/i18n'
import { H2 } from './H2'

export function HowItWorks({ locale = 'en' }: { locale?: Locale }) {
  const tr = translator(locale)
  const steps = [
    {
      n: '01',
      t: tr('Install', 'מתקינים'),
      d: DESKTOP_DOWNLOADS_ENABLED
        ? tr('Add the Chrome extension or push it with Chrome Enterprise. For desktop AI apps, install Pretzel Desktop. People sign in with their work account.', 'מוסיפים את התוסף ל-Chrome או מפיצים אותו עם Chrome Enterprise. לאפליקציות AI במחשב מתקינים את Pretzel Desktop. נכנסים עם חשבון העבודה.')
        : tr('Add the Chrome extension or push it with Chrome Enterprise. People sign in with their work account.', 'מוסיפים את התוסף ל-Chrome או מפיצים אותו עם Chrome Enterprise. נכנסים עם חשבון העבודה.'),
    },
    { n: '02', t: tr('Choose what to protect', 'בוחרים על מה להגן'), d: tr('Start from a preset for your industry, or ask the assistant in plain words. Review every change before it goes live.', 'מתחילים מתבנית מוכנה לתחום שלכם, או מבקשים מהעוזר במילים פשוטות. בודקים כל שינוי לפני שהוא עולה.') },
    { n: '03', t: tr('Publish, then check in', 'מפרסמים וחוזרים לבדוק'), d: tr('Publishing sends the policy to every device within minutes. The overview shows coverage, catches and anything that needs you.', 'המדיניות מגיעה לכל המכשירים תוך דקות. הסקירה מראה כיסוי, תפיסות ומה שדורש טיפול.') },
  ]
  return (
    <section id="how" className="mx-auto flex max-w-[1200px] flex-col gap-11 px-6 py-24">
      <H2 className="max-w-[760px] text-balance">{tr('Set it up in an afternoon. Check on it once a week.', 'מתקינים באחר צהריים אחד. בודקים פעם בשבוע.')}</H2>
      <div className="grid gap-10 md:grid-cols-3">
        {steps.map(({ n, t, d }) => (
          <div key={n} className="flex flex-col gap-3 border-t-2 border-ink pt-[18px]">
            <span className="font-mono text-[14px] text-muted">{n}</span>
            <span className="text-[22px] font-semibold tracking-[-0.015em]">{t}</span>
            <span className="text-pretty text-[16px] leading-[1.55] text-muted">{d}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
