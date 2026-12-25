import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'
import { ChatBubbles } from '@/components/hub/WhatsAppMock'
import { WarningCard } from '@/components/sections/WarningCard'
import { DISCORD_URL, PRETZEL_VISIBLE } from '@/lib/config'
import { noraCta } from '@/lib/cta'
import { localizedPath, translator, type Locale } from '@/lib/i18n'

// Shipped features only (see CONTENT_CLAIMS.md). Newest first.
function shippingLog(locale: Locale) {
  const t = translator(locale)
  const nora = t('Nora', 'נורה')
  return [
    [nora, t('Understands images and voice notes across all packages', 'מבינה תמונות והודעות קוליות בכל החבילות')],
    [nora, t('Cancel a whole day and every customer is told', 'מבטלים יום שלם, וכל הלקוחות מקבלים הודעה')],
    [nora, t('Approve or reject bookings with one tap', 'מאשרים או דוחים תורים בלחיצה אחת')],
    ...(PRETZEL_VISIBLE ? [['Pretzel', t('AI Policy Assistant in Pretzel Console', 'עוזר מדיניות AI ב-Pretzel Console')] as const] : []),
  ] as const
}

function Bullet({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-2.5"><span className="text-brand" aria-hidden="true">—</span>{children}</li>
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const nora = noraCta(locale)
  const arrow = t('→', '←')
  return (
    <>
      <section className="mx-auto flex max-w-[1200px] flex-col items-center gap-[22px] px-6 pb-14 pt-[88px] text-center">
        <div className="flex items-center gap-2 font-mono text-[13px] text-brand">
          <span className="size-[7px] rounded-full bg-brand" />
          {t('mykka.ai · we build AI products', 'mykka.ai · בונים מוצרי AI')}
        </div>
        <h1 className="m-0 max-w-[900px] text-balance text-[clamp(40px,5.6vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          {t('Small AI products that take real work off your plate.', 'מוצרי AI קטנים שמורידים מכם עבודה אמיתית.')}
        </h1>
        <p className="m-0 max-w-[640px] text-pretty text-[19px] leading-[1.5] text-muted">
          {!PRETZEL_VISIBLE ? t(
            'Meet Nora. She books your customers on WhatsApp, straight into your calendar.',
            'תכירו את נורה. היא קובעת תורים ללקוחות שלכם בוואטסאפ, ישר ליומן.',
          ) : t(
            'Two products, one company. Pretzel keeps company data out of AI tools. Nora books your customers on WhatsApp, straight into your calendar.',
            'שני מוצרים, חברה אחת. Pretzel שומר שמידע של החברה לא יגיע לכלי AI. נורה קובעת תורים ללקוחות שלכם בוואטסאפ, ישר ליומן.',
          )}
        </p>
        <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
          <a href="#products" className="rounded-btn bg-btn px-6 py-3.5 text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
            {PRETZEL_VISIBLE ? t('See our products', 'למוצרים שלנו') : t('Meet Nora', 'להכיר את נורה')}
          </a>
          <a
            href={PRETZEL_VISIBLE ? 'mailto:hello@mykka.ai' : nora.href}
            {...(!PRETZEL_VISIBLE ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="rounded-btn bg-fill px-6 py-3.5 text-[16px] text-ink"
          >
            {t('Talk to us', 'דברו איתנו')}
          </a>
        </div>
      </section>

      <section id="products" className={`mx-auto grid scroll-mt-20 gap-6 px-6 pb-[72px] pt-6 ${PRETZEL_VISIBLE ? 'max-w-[1200px] md:grid-cols-2' : 'max-w-[680px]'}`}>
        {PRETZEL_VISIBLE && (
        <article className="flex flex-col gap-5 rounded-token border border-line bg-surface p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#18201c]">
                <ShieldCheck size={26} className="text-[#7fd08a]" aria-hidden="true" />
              </div>
              <h2 className="m-0 text-[28px] font-semibold tracking-[-0.02em]">Pretzel</h2>
            </div>
            <span className="rounded-btn bg-fill px-2.5 py-1.5 font-mono text-[12px] text-muted">{t('For security teams', 'לצוותי אבטחה')}</span>
          </div>
          <p className="m-0 text-[18px] leading-[1.5] text-muted">
            {t(
              'Checks prompts to ChatGPT, Claude and Gemini before they are sent, and catches personal data, passwords and code.',
              'בודק פרומפטים ל-ChatGPT, Claude ו-Gemini לפני השליחה, ותופס פרטים אישיים, סיסמאות וקוד.',
            )}
          </p>
          <div aria-hidden="true" className="flex justify-center rounded-token-sm bg-fill p-5">
            <WarningCard locale={locale} />
          </div>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[16px]">
            <Bullet>{t('Browser extension for Chrome and Edge', 'תוסף לדפדפני Chrome ו-Edge')}</Bullet>
            <Bullet>{t('Detection runs on the device', 'הזיהוי רץ על המכשיר')}</Bullet>
            <Bullet>{t('Policies managed in Pretzel Console', 'המדיניות מנוהלת ב-Pretzel Console')}</Bullet>
          </ul>
          <Link href={localizedPath('/pretzel', locale)} className="mt-auto self-start rounded-btn bg-ink px-[22px] py-[13px] text-[16px] font-medium text-bg transition-opacity hover:opacity-90">
            {t('Explore Pretzel', 'להכיר את Pretzel')} {arrow}
          </Link>
        </article>
        )}

        <article className="flex flex-col gap-5 rounded-token border border-line bg-surface p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Image src="/images/nora-icon.png" alt="" width={48} height={48} className="rounded-xl" />
              <h2 className="m-0 text-[28px] font-semibold tracking-[-0.02em]">{t('Nora', 'נורה')}</h2>
              <span className="rounded-btn bg-brand-soft px-2 py-1 font-mono text-[11px] text-brand">{t('NEW', 'חדש')}</span>
            </div>
            <span className="rounded-btn bg-fill px-2.5 py-1.5 font-mono text-[12px] text-muted">{t('For service businesses', 'לעסקים נותני שירות')}</span>
          </div>
          <p className="m-0 text-[18px] leading-[1.5] text-muted">
            {t(
              'WhatsApp appointment, calendar and client management. Customers book any time of day, straight into your Google Calendar.',
              'ניהול תורים, יומן ולקוחות בוואטסאפ. הלקוחות קובעים בכל שעה, ישר ליומן Google שלכם.',
            )}
          </p>
          <div aria-hidden="true" className="flex flex-1 flex-col justify-center rounded-token-sm bg-[#ece5dd] p-4">
            <ChatBubbles locale={locale} />
          </div>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[16px]">
            <Bullet>{t('Customers book, move and cancel in the chat', 'הלקוחות קובעים, מזיזים ומבטלים בצ׳אט')}</Bullet>
            <Bullet>{t('Syncs with Google Calendar', 'מסתנכרנת עם יומן Google')}</Bullet>
            <Bullet>{t('Hebrew and English', 'עברית ואנגלית')}</Bullet>
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3.5">
            <Link href={localizedPath('/nora', locale)} className="rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
              {t('Explore Nora', 'להכיר את נורה')} {arrow}
            </Link>
            <Link href={PRETZEL_VISIBLE ? nora.href : localizedPath('/pricing', locale)} className="text-[15px] text-muted hover:text-ink">{PRETZEL_VISIBLE ? nora.label : t('See pricing', 'למחירים')}</Link>
          </div>
        </article>
      </section>

      <section className="bg-[#18201c] text-[#f6f7f5]">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-6 py-16 md:grid-cols-2">
          <div className="flex flex-col gap-3.5">
            <div className="font-mono text-[13px] text-[#7fd08a]">{t('Shipping log', 'יומן עדכונים')}</div>
            <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]">{t("We ship every week. Here's what's new.", 'כל שבוע יוצא משהו חדש. הנה האחרונים.')}</h2>
            <p className="m-0 text-[17px] leading-[1.5] text-[#9aa0a6]">{PRETZEL_VISIBLE ? t('Follow along as we add to both products.', 'עוקבים אחרי מה שמתווסף לשני המוצרים.') : t('Follow along as Nora grows.', 'עוקבים אחרי מה שמתווסף לנורה.')}</p>
          </div>
          <ul className="m-0 flex list-none flex-col p-0">
            {shippingLog(locale).map(([product, item]) => (
              <li key={item} className="flex gap-[18px] border-t border-[#2a2d31] py-4 last:border-b">
                {PRETZEL_VISIBLE && <span className="w-[70px] shrink-0 font-mono text-[13px] text-[#9aa0a6]">{product}</span>}
                <span className="text-[16px]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-token bg-brand-soft p-8 sm:p-12">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 max-w-[560px] text-[clamp(26px,3vw,34px)] font-semibold tracking-[-0.03em]">{PRETZEL_VISIBLE ? t('Not sure which product fits? Talk to us.', 'לא בטוחים איזה מוצר מתאים? דברו איתנו.') : t('Not sure Nora fits your business? Talk to us.', 'לא בטוחים שנורה מתאימה לעסק שלכם? דברו איתנו.')}</h2>
            {PRETZEL_VISIBLE && <Link href="/about" className="text-[16px]">{t('More about mykka.ai', 'עוד על mykka.ai (באנגלית)')} {arrow}</Link>}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={PRETZEL_VISIBLE ? 'mailto:hello@mykka.ai' : nora.href}
              {...(!PRETZEL_VISIBLE ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="rounded-btn bg-btn px-6 py-3.5 text-[16px] font-medium text-btn-fg"
            >
              {t('Contact us', 'יצירת קשר')}
            </a>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="rounded-btn bg-surface px-6 py-3.5 text-[16px] text-ink">{t('Join Discord', 'הצטרפות ל-Discord')} ↗</a>
          </div>
        </div>
      </section>
    </>
  )
}
