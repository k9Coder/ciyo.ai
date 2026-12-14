import { DESKTOP_DOWNLOADS_ENABLED } from '@/lib/config'
import { translator, type Locale } from '@/lib/i18n'

export function FactsStrip({ locale = 'en' }: { locale?: Locale }) {
  const tr = translator(locale)
  const facts = [
    { t: tr('On-device detection', 'זיהוי על המכשיר'), d: tr('Prompts are checked before they leave', 'הפרומפט נבדק לפני שהוא יוצא') },
    DESKTOP_DOWNLOADS_ENABLED
      ? { t: tr('Browser and desktop', 'דפדפן ומחשב'), d: tr('Chrome extension and a Windows / Mac app', 'תוסף ל-Chrome ואפליקציה ל-Windows ול-Mac') }
      : { t: tr('Chrome and Edge', 'Chrome ו-Edge'), d: tr('Installs from the Chrome Web Store, no proxy needed', 'התקנה מ-Chrome Web Store, בלי פרוקסי') },
    { t: tr('Rules per team', 'כללים לכל צוות'), d: tr('Different policies for Legal, Finance, Eng', 'מדיניות שונה למשפטית, לכספים ולפיתוח') },
    { t: tr('The prompt stays private', 'הפרומפט נשאר פרטי'), d: tr('Admins see the rule and site, not the text', 'מנהלים רואים את הכלל והאתר, לא את הטקסט') },
  ]
  return (
    <section className="border-y border-line">
      <div className="mx-auto grid max-w-[1200px] gap-x-8 gap-y-4 px-6 py-[22px] sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(({ t, d }) => (
          <div key={t} className="flex flex-col gap-[3px]">
            <span className="text-[16px] font-medium">{t}</span>
            <span className="text-[14px] text-muted">{d}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
