import Image from 'next/image'
import { translator, type Locale } from '@/lib/i18n'

// The weekly link and the owner's dashboard. Pictures and video come from the Nora repo
// (marketing/package-videos, `dashboard` and `dashboard.en`): real dashboard screens with demo data.
export function NoraDashboard({ locale }: { locale: Locale }) {
  const t = translator(locale)
  const steps = [
    [t('Nora writes to you', 'נורה כותבת לכם'), t('Every Sunday morning, a WhatsApp message with how many appointments you have this week and a private link.', 'כל יום ראשון בבוקר, הודעה בוואטסאפ עם מספר התורים השבוע וקישור אישי.')],
    [t('You tap the link', 'לוחצים על הקישור'), t('The dashboard opens on your phone or computer. No app and no password.', 'הדשבורד נפתח בטלפון או במחשב. בלי אפליקציה ובלי סיסמה.')],
    [t('You see it all, and act', 'רואים הכול ומטפלים'), t("Today's appointments, the week ahead and your month in numbers. Approve a waiting booking with one tap.", 'התורים של היום, השבוע הקרוב והחודש במספרים. תור שמחכה לאישור מאשרים בלחיצה.')],
  ] as const

  return (
    <section id="dashboard" className="mx-auto flex max-w-[1200px] scroll-mt-16 flex-col gap-12 px-6 py-[72px]">
      <div className="mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center">
        <div className="font-mono text-[13px] text-brand">{t('Weekly dashboard', 'הדשבורד השבועי')}</div>
        <h2 className="m-0 text-balance text-[clamp(32px,4.4vw,52px)] font-semibold leading-[1.05] tracking-[-0.035em]">
          {t('Your whole week, in one link.', 'כל השבוע שלכם, בקישור אחד.')}
        </h2>
        <p className="m-0 text-balance text-[18px] leading-[1.5] text-muted">
          {t('Ask Nora about your calendar any time. And once a week, she sends you everything in order.', 'אפשר לשאול את נורה על היומן בכל רגע. ופעם בשבוע היא שולחת לכם הכול מסודר.')}
        </p>
      </div>

      {/* Phones get the phone view only: the computer view is unreadable at that width. */}
      <div className="relative overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_15%_0%,#3c9a76_0%,transparent_50%),radial-gradient(circle_at_90%_100%,#2d7d8c_0%,transparent_45%),linear-gradient(150deg,#1f6b4f,#12352c)] px-6 pt-10 md:px-10 md:py-14">
        <div className="relative hidden w-[90%] overflow-hidden rounded-[14px] shadow-[0_30px_70px_rgba(0,0,0,0.35)] ms-auto md:block">
          <div className="flex h-8 items-center gap-1.5 bg-[#e4e8ee] px-3.5" aria-hidden="true">
            {['#ff5f57', '#febc2e', '#28c840'].map((color) => <span key={color} className="size-2.5 rounded-full" style={{ background: color }} />)}
          </div>
          <Image
            src={t('/images/nora-dashboard-desktop.webp', '/images/nora-dashboard-desktop-he.webp')}
            alt={t("Nora's dashboard on a computer: monthly numbers, a booking waiting for approval, today's appointments and a chart of the week", 'הדשבורד של נורה במחשב: נתוני החודש, תור שמחכה לאישור, התורים של היום וגרף של השבוע')}
            width={2000}
            height={1250}
            sizes="(min-width: 1200px) 1000px, 85vw"
            className="block h-auto w-full"
          />
        </div>
        <Image
          src={t('/images/nora-dashboard-phone.webp', '/images/nora-dashboard-phone-he.webp')}
          alt={t('The same dashboard on a phone, with Approve and Reject buttons on a waiting booking', 'אותו דשבורד בטלפון, עם כפתורי אישור ודחייה לתור שמחכה')}
          width={740}
          height={1298}
          sizes="(min-width: 1200px) 290px, (min-width: 768px) 25vw, 300px"
          className="mx-auto -mb-6 block h-auto w-full max-w-[300px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.4)] md:absolute md:bottom-8 md:start-8 md:m-0 md:w-[25%]"
        />
      </div>

      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
        <ol className="m-0 flex list-none flex-col p-0">
          {steps.map(([title, body], i) => (
            <li key={title} className="flex gap-5 border-t border-line py-6 last:border-b">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft font-mono text-[14px] text-brand">{i + 1}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 text-[21px] font-semibold">{title}</h3>
                <p className="m-0 text-[17px] leading-[1.5] text-muted">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <video
          className="mx-auto aspect-[9/16] w-full max-w-[300px] rounded-[24px] bg-[#0c1210] shadow-[var(--shadow)]"
          src={t('/videos/nora-dashboard.mp4', '/videos/nora-dashboard-he.mp4')}
          poster={t('/images/nora-dashboard-poster.jpg', '/images/nora-dashboard-poster-he.jpg')}
          aria-label={t('Video: the weekly dashboard, from message to approval', 'סרטון: הדשבורד השבועי, מההודעה ועד האישור')}
          controls
          muted
          playsInline
          preload="none"
        >
          {t("Your browser can't play this video.", 'הדפדפן שלכם לא יכול להציג את הסרטון.')}
        </video>
      </div>
    </section>
  )
}
