import Link from 'next/link'
import { BellRing, CalendarCheck2, CalendarDays, MessageCircle, Play, type LucideIcon } from 'lucide-react'
import { WhatsAppPhone } from '@/components/hub/WhatsAppMock'
import { FAQ } from '@/components/sections/FAQ'
import { NoraDashboard } from '@/components/sections/NoraDashboard'
import { NoraPlans } from '@/components/sections/NoraPlans'
import { noraCta } from '@/lib/cta'
import { localizedPath, translator, type Locale } from '@/lib/i18n'
import { NORA_BUSINESS_SLUGS, noraBusinesses, noraFaq } from '@/lib/nora-business'

// Appointment, calendar and client management only: Nora declines general AI requests, as Meta's
// WhatsApp Business rules require. Keep in step with CONTENT_CLAIMS.md.
function content(locale: Locale) {
  const t = translator(locale)
  const skills: Array<{ Icon: LucideIcon; title: string; body: string }> = [
    { Icon: CalendarDays, title: t('Books, moves and cancels', 'קובעת, מזיזה ומבטלת'), body: t('Customers do it in the chat. Nora offers only real free slots from your Google Calendar, so nobody gets double-booked.', 'הלקוחות עושים הכול בצ׳אט. נורה מציעה רק שעות שבאמת פנויות ביומן Google שלכם, כך שאין כפילויות.') },
    { Icon: MessageCircle, title: t('Answers about your business', 'עונה על שאלות על העסק'), body: t('Prices, hours and policies, from the answers you give it.', 'מחירים, שעות ומדיניות, לפי התשובות שנתתם לה.') },
    { Icon: BellRing, title: t('Reminds and follows up', 'מזכירה ושומרת על קשר'), body: t('A reminder with confirm or cancel buttons goes out the day before. On the Growth plan, Nora also invites back customers who have not visited in a while, with an easy opt-out.', 'תזכורת עם כפתור אישור או ביטול יוצאת יום לפני. במסלול צמיחה נורה גם מזמינה חזרה לקוחות שלא ביקרו זמן מה, עם הסרה קלה.') },
    { Icon: CalendarCheck2, title: t('Runs your schedule by message', 'מנהלת את היומן בהודעה'), body: t('Check your day, approve bookings with one tap, or cancel a whole day and Nora tells every customer.', 'בודקים מה יש היום, מאשרים תורים בלחיצה, או מבטלים יום שלם ונורה מודיעה לכל הלקוחות.') },
  ]
  const steps = [
    [t('We set up your WhatsApp number', 'מחברים לכם מספר וואטסאפ'), t('We connect a dedicated number for your business together with you.', 'אנחנו מחברים יחד איתכם מספר ייעודי לעסק.')],
    [t('Connect Google Calendar', 'מחברים את יומן Google'), t('Set your services, hours and durations.', 'מגדירים שירותים, שעות ומשך לכל תור.')],
    [t('Nora takes the bookings', 'נורה קובעת את התורים'), t('When a customer asks for a person, Nora alerts you and steps back.', 'כשלקוח מבקש לדבר עם בן אדם, נורה מעדכנת אתכם ומפנה את מקומה.')],
  ] as const
  // What happens when in the promo video. Both languages share the same timing
  // (marketing/package-videos/promo.html and promo.en.html in the Nora repo).
  const moments = [
    ['0:05', t('Nora replies and books, any time of day', 'נורה עונה וקובעת תור בכל שעה')],
    ['0:11', t('The booking goes straight into Google Calendar', 'התור נכנס ישר ליומן Google')],
    ['0:16', t('A reminder goes out the day before', 'תזכורת יוצאת יום לפני')],
    ['0:21', t("Need today's schedule? Just ask Nora", 'רוצים לדעת מה יש היום? שואלים את נורה')],
    ['0:28', t('Sick day? Cancel it all, every customer is told', 'חולים? מבטלים יום שלם, וכל הלקוחות מקבלים הודעה')],
    ['0:35', t('Prefer to approve yourself? One tap', 'רוצים לאשר כל תור לבד? בלחיצה אחת')],
  ] as const
  // Businesses without a page of their own. The ones with a page come from noraBusinesses().
  const madeFor = t(['Coaches', 'Dentists'], ['מאמנים', 'רופאי שיניים'])
  // Newest first. Shipped features only — this list grows as Nora does.
  const whatsNew = [
    t('Understands images and voice notes across all packages', 'מבינה תמונות והודעות קוליות בכל החבילות'),
    t('Cancel a whole day and every customer is told', 'מבטלים יום שלם, וכל הלקוחות מקבלים הודעה'),
    t('Approve or reject bookings with one tap', 'מאשרים או דוחים תורים בלחיצה אחת'),
    t('Hebrew and English, in your time zone', 'עברית ואנגלית, באזור הזמן שלכם'),
  ]
  return { skills, steps, moments, madeFor, whatsNew }
}

export function NoraPage({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const cta = noraCta(locale)
  const { skills, steps, moments, madeFor, whatsNew } = content(locale)
  return (
    <>
      <section className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-16 pt-[72px] lg:grid-cols-2">
        <div className="flex flex-col gap-[22px]">
          <div className="flex items-center gap-2 font-mono text-[13px] text-brand">
            <span className="size-[7px] rounded-full bg-brand" />
            {t('Appointment booking on WhatsApp for service businesses', 'מערכת לניהול תורים בוואטסאפ לעסקים')}
          </div>
          <h1 className="m-0 text-balance text-[clamp(40px,5.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {t('Your business answers on WhatsApp. Even at 2am.', 'העסק שלכם עונה בוואטסאפ. גם בשתיים בלילה.')}
          </h1>
          <p className="m-0 max-w-[540px] text-pretty text-[19px] leading-[1.5] text-muted">
            {t(
              'Nora is an AI assistant that books for you. Customers book, move and cancel appointments in the chat, with no app or link to open. It all syncs with your Google Calendar. In Hebrew or English.',
              'נורה היא עוזרת AI שקובעת תורים במקומכם. הלקוחות קובעים, מזיזים ומבטלים בצ׳אט, בלי אפליקציה ובלי קישור. הכול מסתנכרן עם יומן Google שלכם. בעברית או באנגלית.',
            )}
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a href={cta.href} target="_blank" rel="noopener noreferrer" className="rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
              {cta.label}
            </a>
            <a href="#video" className="flex items-center gap-2 rounded-btn bg-fill px-[22px] py-[13px] text-[16px] text-ink">
              <Play size={14} fill="currentColor" aria-hidden="true" />
              {t('Watch the video', 'לצפייה בסרטון')}
            </a>
          </div>
        </div>
        <div className="flex min-w-0 justify-center">
          <WhatsAppPhone locale={locale} />
        </div>
      </section>

      <section id="video" className="scroll-mt-16 bg-[#18201c] text-[#f6f7f5]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 py-[72px] lg:grid-cols-2">
          <video
            className="mx-auto aspect-[9/16] w-full max-w-[380px] rounded-token bg-[#0c1210]"
            src={t('/videos/nora-promo.mp4', '/videos/nora-promo-he.mp4')}
            poster={t('/images/nora-promo-poster.jpg', '/images/nora-promo-poster-he.jpg')}
            aria-label={t('Video: Nora in action', 'סרטון: נורה בפעולה')}
            controls
            muted
            playsInline
            preload="metadata"
          >
            {t("Your browser can't play this video.", 'הדפדפן שלכם לא יכול להציג את הסרטון.')}
          </video>
          <div className="flex flex-col gap-6">
            <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">{t('See Nora in action', 'נורה בפעולה')}</h2>
            <ol className="m-0 list-none p-0">
              {moments.map(([time, text]) => (
                <li key={time} className="flex gap-[18px] border-t border-[#33383d] py-[15px] text-[18px] leading-[1.4]">
                  <span className="w-11 shrink-0 font-mono text-[14px] leading-[25px] text-[#7fd08a]">{time}</span>{text}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-[72px]">
        <div className="flex flex-col gap-2.5">
          <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">{t('What Nora does', 'מה נורה עושה')}</h2>
          <p className="m-0 text-[18px] text-muted">{t('Appointments, calendar and clients. Nothing else: Nora is not a general AI chatbot.', 'תורים, יומן ולקוחות. זה הכול: נורה היא לא צ׳אטבוט AI כללי.')}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ Icon, title, body }) => (
            <div key={title} className="flex flex-col gap-3 rounded-token border border-line bg-surface p-7">
              <Icon size={28} className="text-brand" aria-hidden="true" />
              <h3 className="m-0 text-[21px] font-semibold">{title}</h3>
              <p className="m-0 text-[16px] leading-[1.5] text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <NoraDashboard locale={locale} />

      <section className="bg-brand-soft">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-16">
          <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">{t('How to get started', 'איך מתחילים')}</h2>
          <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-3">
            {steps.map(([title, body], i) => (
              <li key={title} className="flex flex-col gap-2">
                <span className="font-mono text-[13px] text-brand">0{i + 1}</span>
                <h3 className="m-0 text-[21px] font-semibold">{title}</h3>
                <p className="m-0 text-[16px] leading-[1.5] text-muted">{body}</p>
              </li>
            ))}
          </ol>
          <p className="m-0 max-w-[720px] text-[15px] leading-[1.5] text-muted">
            {t(
              "Already use WhatsApp Business? Connecting your existing number is not available yet. It depends on Meta's approval.",
              'כבר עובדים עם WhatsApp Business? חיבור המספר הקיים עדיין לא זמין. זה תלוי באישור של Meta.',
            )}
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-[72px]">
        <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">{t('Made for', 'למי זה מתאים')}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-3 p-0 text-[18px]">
          {NORA_BUSINESS_SLUGS.map((slug) => (
            <li key={slug}>
              <Link href={localizedPath(`/nora/${slug}`, locale)} className="block rounded-btn border border-line bg-surface px-5 py-3 hover:border-brand">
                {noraBusinesses(locale)[slug].name} <span className="text-brand" aria-hidden="true">{t('→', '←')}</span>
              </Link>
            </li>
          ))}
          {madeFor.map((who) => (
            <li key={who} className="rounded-btn border border-line bg-surface px-5 py-3">{who}</li>
          ))}
        </ul>
      </section>

      <section id="pricing" className="mx-auto flex max-w-[1200px] scroll-mt-16 flex-col gap-6 px-6 pb-[72px]">
        <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">{t('Pricing', 'מחירים')}</h2>
        <NoraPlans locale={locale} />
        <div className="max-w-[800px]"><FAQ title={t('Common questions', 'שאלות נפוצות')} items={noraFaq(locale)} /></div>
      </section>

      <section id="new" className="bg-[#18201c] text-[#f6f7f5]">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-6 py-16 md:grid-cols-2">
          <div className="flex flex-col gap-3.5">
            <div className="font-mono text-[13px] text-[#7fd08a]">{t("What's new", 'מה חדש')}</div>
            <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]">{t('What we added lately.', 'מה הוספנו לאחרונה.')}</h2>
          </div>
          <ul className="m-0 flex list-none flex-col p-0">
            {whatsNew.map((item) => (
              <li key={item} className="border-t border-[#2a2d31] py-4 text-[16px] last:border-b">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-token bg-[#1f6b4f] p-8 text-white sm:p-12">
          <h2 className="m-0 text-[clamp(26px,3vw,34px)] font-semibold tracking-[-0.03em]">{t('Let Nora answer your next customer.', 'תנו לנורה לענות ללקוח הבא.')}</h2>
          <a href={cta.href} target="_blank" rel="noopener noreferrer" className="rounded-btn bg-white px-6 py-3.5 text-[16px] font-medium text-[#1f6b4f]">
            {cta.label} {t('→', '←')}
          </a>
        </div>
      </section>
    </>
  )
}
