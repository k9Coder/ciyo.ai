import Link from 'next/link'
import { AppWindow, LayoutDashboard, MessageSquareText, Monitor, type LucideIcon } from 'lucide-react'
import { AssistantMock, ConsoleMock, DesktopMock, ExtensionMock } from '@/components/product/ProductMocks'
import { WarningCard } from '@/components/sections/WarningCard'
import { DESKTOP_DOWNLOADS_ENABLED, IS_PILOT_MODE } from '@/lib/config'
import { primaryCta } from '@/lib/cta'
import { localizedPath, translator, type Locale } from '@/lib/i18n'
import { productFaq } from '@/lib/product-faq'

const H2_CLASS = 'm-0 text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]'
const KICKER = 'font-mono text-[13px] text-muted'
const ROW_SPLIT = 'mx-auto grid max-w-[1200px] items-center gap-14 px-6 md:grid-cols-2'

export function ProductPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const cta = primaryCta(locale)
  const jumps: Array<{ Icon: LucideIcon; href: string; label: string }> = [
    { Icon: AppWindow, href: '#extension', label: t('Extension', 'תוסף') },
    { Icon: Monitor, href: '#desktop', label: t('Desktop', 'מחשב') },
    { Icon: LayoutDashboard, href: '#console', label: t('Console', 'קונסולה') },
    { Icon: MessageSquareText, href: '#assistant', label: t('Assistant', 'עוזר') },
  ]
  // The apps' own screens are English only today, so their pictures are too.
  const englishScreen = locale === 'he' && <p className="m-0 text-[14px] text-muted">המסכים מוצגים כפי שהם היום, באנגלית.</p>
  return (
    <div>
      <section className="mx-auto flex max-w-[1200px] flex-col gap-[18px] px-6 pb-10 pt-[72px]">
        <div className={KICKER}>{t('Product', 'המוצר')}</div>
        <h1 className="m-0 max-w-[900px] text-balance text-[clamp(38px,5vw,60px)] font-semibold leading-[1.04] tracking-[-0.035em]">
          {t('Two apps your team installs. One console you run.', 'שתי אפליקציות שהצוות מתקין. קונסולה אחת שאתם מנהלים.')}
        </h1>
        <p className="m-0 max-w-[640px] text-[19px] leading-[1.5] text-muted">
          {t(
            'Employees get the browser extension and, if they use AI desktop apps, Pretzel Desktop. IT sets one policy in the console, and both apps follow it.',
            'העובדים מקבלים תוסף לדפדפן, ואם הם משתמשים באפליקציות AI במחשב, גם את Pretzel Desktop. ב-IT קובעים מדיניות אחת בקונסולה, ושתי האפליקציות פועלות לפיה.',
          )}
        </p>
        <nav aria-label={t('On this page', 'בעמוד הזה')} className="mt-2 flex flex-wrap gap-2">
          {jumps.map(({ Icon, href, label }) => (
            <a key={href} href={href}
              className="flex items-center gap-2 rounded-btn border border-line px-3.5 py-2 text-[15px] text-ink transition-colors hover:border-ink">
              <Icon size={18} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />{label}
            </a>
          ))}
        </nav>
      </section>

      <section id="extension" className={`${ROW_SPLIT} scroll-mt-20 py-14`}>
        <div className="flex flex-col gap-4">
          <span className={KICKER}>{t('01 · Browser extension', '01 · תוסף לדפדפן')}</span>
          <h2 className={H2_CLASS}>{t("Stops the prompt before it's sent, then offers a safe way to send it.", 'עוצר את הפרומפט לפני השליחה, ומציע דרך בטוחה לשלוח אותו.')}</h2>
          <div className="flex flex-col border-t border-line">
            <div className="border-b border-line py-3 text-[16px] leading-[1.5]"><b className="font-semibold">{t('Block', 'חסימה')}</b> <span className="text-muted">{t('for data that must never leave. One click removes it and sends the rest.', 'למידע שאסור שיצא. לחיצה אחת מסירה אותו ושולחת את השאר.')}</span></div>
            <div className="border-b border-line py-3 text-[16px] leading-[1.5]"><b className="font-semibold">{t('Warn', 'אזהרה')}</b> <span className="text-muted">{t('for things that need a second look. The person decides.', 'לדברים שכדאי לבדוק שוב. ההחלטה בידי מי ששולח.')}</span></div>
            <div className="border-b border-line py-3 text-[16px] leading-[1.5]"><b className="font-semibold">{t('Deploy', 'התקנה')}</b> <span className="text-muted">{t('from the Chrome Web Store or push it with Chrome Enterprise.', 'מ-Chrome Web Store, או הפצה עם Chrome Enterprise.')}</span></div>
          </div>
        </div>
        {locale === 'he'
          ? <div className="flex justify-center rounded-[calc(var(--r)+6px)] bg-fill p-5 sm:p-8"><WarningCard locale="he" /></div>
          : <ExtensionMock />}
      </section>

      <section id="desktop" className={`${ROW_SPLIT} scroll-mt-20 py-14`}>
        <div className="flex flex-col gap-4 md:order-2">
          <span className={KICKER}>02 · Pretzel Desktop</span>
          <h2 className={H2_CLASS}>{t('Covers the AI apps outside the browser.', 'מכסה גם את אפליקציות ה-AI שמחוץ לדפדפן.')}</h2>
          <p className="m-0 text-[17px] leading-[1.55] text-muted">
            {t(
              'A small app for Windows and Mac covering the ChatGPT, Claude, and Gemini desktop apps. It sits in the tray, shows one clear status (protected or off), and opens the same block and warn window when a rule matches.',
              'אפליקציה קטנה ל-Windows ול-Mac שמכסה את אפליקציות המחשב של ChatGPT, Claude ו-Gemini. היא יושבת במגש המערכת, מציגה מצב אחד ברור (מוגן או כבוי) ופותחת את אותו חלון חסימה או אזהרה כשכלל מופעל.',
            )}
          </p>
          <div className="flex flex-wrap gap-[18px] text-[15px]">
            <span className="flex items-center gap-[7px]"><span className="size-2 rounded-full bg-brand" />{t('Protected', 'מוגן')}</span>
            <span className="flex items-center gap-[7px]"><span className="size-2 rounded-full bg-warn" />{t('Rules not loaded', 'הכללים לא נטענו')}</span>
            <span className="flex items-center gap-[7px]"><span className="size-2 rounded-full bg-block" />{t('Protection off', 'ההגנה כבויה')}</span>
          </div>
          {DESKTOP_DOWNLOADS_ENABLED
            ? <Link href="/download" className="self-start text-[16px] text-ink underline underline-offset-4">{t('Download Pretzel Desktop', 'הורדת Pretzel Desktop (באנגלית)')}</Link>
            : <span className="self-start font-mono text-[13px] text-muted">{t('Coming soon', 'בקרוב')}</span>}
          {englishScreen}
        </div>
        <div lang="en" dir="ltr" className="md:order-1"><DesktopMock /></div>
      </section>

      <section id="console" className="scroll-mt-16 border-y border-line bg-surface">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-[88px]">
          <div className="flex max-w-[680px] flex-col gap-3.5">
            <span className={KICKER}>{t('03 · Admin console', '03 · קונסולת ניהול')}</span>
            <h2 className={H2_CLASS}>{t('One screen tells you if everyone is covered.', 'מסך אחד שמראה אם כולם מכוסים.')}</h2>
            <p className="m-0 text-[17px] leading-[1.55] text-muted">
              {t(
                "Policies, people, activity and publishing. The overview shows coverage, what was caught this week and anything that isn't live yet.",
                'מדיניות, אנשים, פעילות ופרסום. הסקירה מראה כמה אנשים מכוסים, מה נתפס השבוע ומה עוד לא פורסם.',
              )}
            </p>
            {englishScreen}
          </div>
          <div lang="en" dir="ltr"><ConsoleMock /></div>
        </div>
      </section>

      <section id="assistant" className={`${ROW_SPLIT} scroll-mt-20 py-[88px]`}>
        <div className="flex flex-col gap-4">
          <span className={KICKER}>{t('04 · Assistant', '04 · עוזר')}</span>
          <h2 className={H2_CLASS}>{t('Ask for a change. Review it. Apply it.', 'מבקשים שינוי. בודקים. מחילים.')}</h2>
          <p className="m-0 text-[17px] leading-[1.55] text-muted">
            {t(
              'The assistant can add divisions and teams, write rules and invite people. Every change shows as a diff first, and nothing goes live until you publish.',
              'העוזר יכול להוסיף מחלקות וצוותים, לכתוב כללים ולהזמין אנשים. כל שינוי מוצג קודם לבדיקה, ושום דבר לא עולה עד שמפרסמים.',
            )}
          </p>
          {englishScreen}
        </div>
        <div lang="en" dir="ltr"><AssistantMock /></div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-20">
        <p className="mb-3 text-center font-mono text-[13px] text-muted">{t('How it works', 'איך זה עובד')}</p>
        <h2 className="mb-10 text-center text-[clamp(28px,3.4vw,40px)] font-semibold tracking-[-0.03em]">{t('Common questions', 'שאלות נפוצות')}</h2>
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {productFaq(locale).map(({ question, answer }) => (
            <div key={question} className="rounded-token border border-line bg-surface p-7">
              <h3 className="mb-3 text-[18px] font-semibold text-ink">{question}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-[calc(var(--r)+6px)] bg-fill p-12">
          <h2 className="m-0 max-w-[600px] text-[clamp(26px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.03em]">{IS_PILOT_MODE ? t('Try all four in the pilot.', 'לנסות את ארבעתם בפיילוט.') : t('Try all four.', 'לנסות את ארבעתם.')}</h2>
          <div className="flex flex-wrap gap-2.5">
            <Link href={cta.href} className="whitespace-nowrap rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">{cta.label}</Link>
            <Link href={localizedPath('/security', locale)} className="whitespace-nowrap rounded-btn bg-surface px-[22px] py-[13px] text-[16px] text-ink">{t('Security', 'אבטחה')}</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
