import Link from 'next/link'
import { AppWindow, LayoutDashboard, MessageSquareText, Monitor, type LucideIcon } from 'lucide-react'
import { DESKTOP_DOWNLOADS_ENABLED } from '@/lib/config'
import { localizedPath, translator, type Locale } from '@/lib/i18n'
import { H2 } from './H2'

export function ProductParts({ locale = 'en' }: { locale?: Locale }) {
  const t = translator(locale)
  const parts: Array<{ Icon: LucideIcon; who: string; name: string; d: string; href: string }> = [
    { Icon: AppWindow, who: t('For employees', 'לעובדים'), name: t('Browser extension', 'תוסף לדפדפן'), d: t('Checks prompts in ChatGPT, Claude and Gemini and offers a safe way to send.', 'בודק פרומפטים ב-ChatGPT, Claude ו-Gemini ומציע דרך בטוחה לשלוח.'), href: '/product#extension' },
    {
      Icon: Monitor,
      who: DESKTOP_DOWNLOADS_ENABLED ? t('For employees', 'לעובדים') : t('For employees · Coming soon', 'לעובדים · בקרוב'),
      name: t('Desktop app', 'אפליקציה למחשב'),
      d: t('Covers AI desktop apps. Lives in the tray and asks before anything risky is sent.', 'מכסה אפליקציות AI במחשב. יושבת במגש המערכת ושואלת לפני שמשהו מסוכן נשלח.'),
      href: '/product#desktop',
    },
    { Icon: LayoutDashboard, who: t('For IT', 'ל-IT'), name: t('Admin console', 'קונסולת ניהול'), d: t('Policies, people, activity and publishing, on one screen you check weekly.', 'מדיניות, אנשים, פעילות ופרסום, במסך אחד שבודקים פעם בשבוע.'), href: '/product#console' },
    { Icon: MessageSquareText, who: t('For IT', 'ל-IT'), name: t('Assistant', 'עוזר'), d: t('Ask for a change in plain words. It adds divisions, rules and members, and shows the diff first.', 'מבקשים שינוי במילים פשוטות. הוא מוסיף מחלקות, כללים ואנשים, ומראה קודם מה ישתנה.'), href: '/product#assistant' },
  ]
  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <H2 className="max-w-[640px]">{t('Four parts, one policy', 'ארבעה חלקים, מדיניות אחת')}</H2>
          <Link href={localizedPath('/product', locale)} className="text-[16px] text-ink underline underline-offset-4">{t('Tour the product', 'סיור במוצר')}</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map(({ Icon, who, name, d, href }) => (
            <Link key={name} href={localizedPath(href, locale)}
              className="flex flex-col gap-2.5 rounded-token border border-line bg-bg p-6 text-ink transition-colors hover:border-ink">
              <Icon size={26} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
              <span className="font-mono text-[13px] text-muted">{who}</span>
              <span className="text-[20px] font-semibold">{name}</span>
              <span className="text-[15px] leading-[1.5] text-muted">{d}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
