import type { Metadata } from 'next'
import { BellRing, CalendarCheck2, CalendarDays, MessageCircle, Play, type LucideIcon } from 'lucide-react'
import { noraCta } from '@/lib/cta'
import { buildSocialMetadata } from '@/lib/metadata'
import { WhatsAppPhone } from '@/components/hub/WhatsAppMock'

const DESCRIPTION =
  'Nora by mykka.ai is a WhatsApp appointment, calendar and client management system for service businesses. Customers book, move and cancel in chat, and it all syncs with Google Calendar, in Hebrew or English.'

export const metadata: Metadata = {
  title: { absolute: 'Nora by mykka.ai — WhatsApp appointment system for service businesses' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/nora' },
  ...buildSocialMetadata({ title: 'Nora — appointments on WhatsApp, by mykka.ai', description: DESCRIPTION, path: '/nora' }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://mykka.ai/#nora',
  name: 'Nora',
  alternateName: 'Nora by mykka.ai',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'WhatsApp',
  description: DESCRIPTION,
  url: 'https://mykka.ai/nora',
  publisher: { '@id': 'https://mykka.ai/#org' },
}

// Appointment, calendar and client management only: Nora declines general AI requests, as Meta's
// WhatsApp Business rules require. Keep in step with CONTENT_CLAIMS.md.
const SKILLS: Array<{ Icon: LucideIcon; title: string; body: string }> = [
  { Icon: CalendarDays, title: 'Books, moves and cancels', body: 'Customers do it in the chat. Nora offers only real free slots from your Google Calendar, so nobody gets double-booked.' },
  { Icon: MessageCircle, title: 'Answers about your business', body: 'Prices, hours and policies, from the answers you give it.' },
  { Icon: BellRing, title: 'Reminds and follows up', body: 'A reminder goes out the day before. On the Pro plan, Nora also invites back customers who have not visited in a while, with an easy opt-out.' },
  { Icon: CalendarCheck2, title: 'Runs your schedule by message', body: 'Check your day, approve bookings with one tap, or cancel a whole day and Nora tells every customer.' },
]

const STEPS = [
  ['We set up your WhatsApp number', 'In the pilot, we connect a dedicated number for your business together with you.'],
  ['Connect Google Calendar', 'Set your services, hours and durations.'],
  ['Nora takes the bookings', 'When a customer asks for a person, Nora alerts you and steps back.'],
] as const

const MADE_FOR = ['Barbershops', 'Beauty clinics', 'Coaches', 'Dentists']

// Newest first. Shipped features only — this list grows as Nora does.
const WHATS_NEW = [
  'Understands voice notes and images',
  'Cancel a whole day and every customer is told',
  'Approve or reject bookings with one tap',
  'Hebrew and English, in your time zone',
]

export default function NoraPage() {
  const cta = noraCta()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-16 pt-[72px] lg:grid-cols-2">
        <div className="flex flex-col gap-[22px]">
          <div className="flex items-center gap-2 font-mono text-[13px] text-brand">
            <span className="size-[7px] rounded-full bg-brand" />
            WhatsApp appointment, calendar and client management
          </div>
          <h1 className="m-0 text-balance text-[clamp(40px,5.4vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Your business answers on WhatsApp. Even at 2am.
          </h1>
          <p className="m-0 max-w-[540px] text-pretty text-[19px] leading-[1.5] text-muted">
            Customers book, move and cancel appointments in the chat, with no app or link to open. It all
            syncs with your Google Calendar. In Hebrew or English.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a href={cta.href} className="rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
              {cta.label}
            </a>
            <a href="#video" className="flex items-center gap-2 rounded-btn bg-fill px-[22px] py-[13px] text-[16px] text-ink">
              <Play size={14} fill="currentColor" aria-hidden="true" />
              Watch the video
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <WhatsAppPhone />
        </div>
      </section>

      <section id="video" className="mx-auto flex max-w-[1200px] scroll-mt-20 flex-col gap-6 px-6 pb-[72px] pt-6">
        <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">See Nora in action</h2>
        <video
          className="mx-auto aspect-video w-full max-w-[960px] rounded-token bg-[#18201c] object-contain"
          src="/videos/nora-promo.mp4"
          poster="/images/nora-icon.png"
          controls
          muted
          playsInline
          preload="metadata"
        >
          Your browser can&apos;t play this video.
        </video>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 pb-[72px]">
        <div className="flex flex-col gap-2.5">
          <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">What Nora does</h2>
          <p className="m-0 text-[18px] text-muted">Appointments, calendar and clients. Nothing else: Nora is not a general AI chatbot.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map(({ Icon, title, body }) => (
            <div key={title} className="flex flex-col gap-3 rounded-token border border-line bg-surface p-7">
              <Icon size={28} className="text-brand" aria-hidden="true" />
              <h3 className="m-0 text-[21px] font-semibold">{title}</h3>
              <p className="m-0 text-[16px] leading-[1.5] text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-soft">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-16">
          <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">How the pilot works</h2>
          <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-3">
            {STEPS.map(([title, body], i) => (
              <li key={title} className="flex flex-col gap-2">
                <span className="font-mono text-[13px] text-brand">0{i + 1}</span>
                <h3 className="m-0 text-[21px] font-semibold">{title}</h3>
                <p className="m-0 text-[16px] leading-[1.5] text-muted">{body}</p>
              </li>
            ))}
          </ol>
          <p className="m-0 max-w-[720px] text-[15px] leading-[1.5] text-muted">
            Already use WhatsApp Business? Connecting your existing number is not available yet. It depends on Meta&apos;s approval.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-[72px]">
        <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold tracking-[-0.03em]">Made for</h2>
        <ul className="m-0 flex list-none flex-wrap gap-3 p-0 text-[18px]">
          {MADE_FOR.map((who) => (
            <li key={who} className="rounded-btn border border-line bg-surface px-5 py-3">{who}</li>
          ))}
        </ul>
      </section>

      <section id="new" className="bg-[#18201c] text-[#f6f7f5]">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-6 py-16 md:grid-cols-2">
          <div className="flex flex-col gap-3.5">
            <div className="font-mono text-[13px] text-[#7fd08a]">What&apos;s new</div>
            <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]">What we added lately.</h2>
          </div>
          <ul className="m-0 flex list-none flex-col p-0">
            {WHATS_NEW.map((item) => (
              <li key={item} className="border-t border-[#2a2d31] py-4 text-[16px] last:border-b">{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-token bg-[#1f6b4f] p-8 text-white sm:p-12">
          <h2 className="m-0 text-[clamp(26px,3vw,34px)] font-semibold tracking-[-0.03em]">Let Nora answer your next customer.</h2>
          <a href={cta.href} className="rounded-btn bg-white px-6 py-3.5 text-[16px] font-medium text-[#1f6b4f]">
            {cta.label} →
          </a>
        </div>
      </section>
    </>
  )
}
