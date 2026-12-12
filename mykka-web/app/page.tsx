import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'
import { DISCORD_URL } from '@/lib/config'
import { noraCta } from '@/lib/cta'
import { buildSocialMetadata } from '@/lib/metadata'
import { ChatBubbles } from '@/components/hub/WhatsAppMock'

const DESCRIPTION =
  'mykka.ai builds focused AI products. Pretzel keeps company data out of AI tools like ChatGPT, Claude and Gemini. Nora answers your customers on WhatsApp and books them into your calendar.'

export const metadata: Metadata = {
  title: { absolute: 'mykka.ai — Pretzel and Nora, AI products that take work off your plate' },
  description: DESCRIPTION,
  alternates: { canonical: 'https://mykka.ai/' },
  ...buildSocialMetadata({ title: 'mykka.ai — Pretzel and Nora', description: DESCRIPTION, path: '/' }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://mykka.ai/#org',
      name: 'mykka.ai',
      url: 'https://mykka.ai',
      logo: { '@type': 'ImageObject', url: 'https://mykka.ai/images/logo.png', width: 512, height: 512 },
      description: 'mykka.ai builds Pretzel, an AI data loss prevention platform that keeps sensitive data out of AI tools, and Nora, a WhatsApp assistant that answers customers and books appointments for small businesses.',
      foundingDate: '2024',
      sameAs: ['https://www.linkedin.com/company/mykka-ai', 'https://twitter.com/mykka_ai'],
    },
  ],
}

// Shipped features only (see CONTENT_CLAIMS.md). Newest first.
const SHIPPING_LOG = [
  ['Nora', 'Understands voice notes and images in chat'],
  ['Nora', 'Steps back when the owner replies to a customer'],
  ['Nora', 'Quotes and lead capture for contractors'],
  ['Pretzel', 'AI Policy Assistant in Pretzel Console'],
] as const

function Bullet({ children }: { children: React.ReactNode }) {
  return <li className="flex gap-2.5"><span className="text-brand" aria-hidden="true">—</span>{children}</li>
}

export default function HomePage() {
  const nora = noraCta()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto flex max-w-[1200px] flex-col items-center gap-[22px] px-6 pb-14 pt-[88px] text-center">
        <div className="flex items-center gap-2 font-mono text-[13px] text-brand">
          <span className="size-[7px] rounded-full bg-brand" />
          mykka.ai · we build AI products
        </div>
        <h1 className="m-0 max-w-[900px] text-balance text-[clamp(40px,5.6vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Small AI products that take real work off your plate.
        </h1>
        <p className="m-0 max-w-[640px] text-pretty text-[19px] leading-[1.5] text-muted">
          Two products, one company. Pretzel keeps company data out of AI tools. Nora answers your
          customers on WhatsApp and books them straight into your calendar.
        </p>
        <div className="mt-1.5 flex flex-wrap justify-center gap-2.5">
          <a href="#products" className="rounded-btn bg-btn px-6 py-3.5 text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
            See our products
          </a>
          <a href="mailto:hello@mykka.ai" className="rounded-btn bg-fill px-6 py-3.5 text-[16px] text-ink">Talk to us</a>
        </div>
      </section>

      <section id="products" className="mx-auto grid max-w-[1200px] scroll-mt-20 gap-6 px-6 pb-[72px] pt-6 md:grid-cols-2">
        <article className="flex flex-col gap-5 rounded-token border border-line bg-surface p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#18201c]">
                <ShieldCheck size={26} className="text-[#7fd08a]" aria-hidden="true" />
              </div>
              <h2 className="m-0 text-[28px] font-semibold tracking-[-0.02em]">Pretzel</h2>
            </div>
            <span className="rounded-btn bg-fill px-2.5 py-1.5 font-mono text-[12px] text-muted">For security teams</span>
          </div>
          <p className="m-0 text-[18px] leading-[1.5] text-muted">
            Checks prompts to ChatGPT, Claude and Gemini before they are sent, and catches personal data, passwords and code.
          </p>
          <div aria-hidden="true" className="rounded-token-sm border border-line bg-bg p-[18px] font-mono text-[14px] leading-[1.7]">
            Summarize the contract for{' '}
            <span className="rounded bg-block-fill px-1.5 py-px text-block">Dana Levi, ID 0•••••42</span> and email it to…
            <div className="mt-3 flex flex-wrap items-center gap-2.5 font-sans text-[14px]">
              <span className="font-medium text-block">1 personal detail found</span>
              <span className="rounded-btn bg-btn px-3 py-1 text-btn-fg">Remove and send</span>
            </div>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[16px]">
            <Bullet>Browser extension for Chrome and Edge</Bullet>
            <Bullet>Detection runs on the device</Bullet>
            <Bullet>Policies managed in Pretzel Console</Bullet>
          </ul>
          <Link href="/pretzel" className="mt-auto self-start rounded-btn bg-ink px-[22px] py-[13px] text-[16px] font-medium text-bg transition-opacity hover:opacity-90">
            Explore Pretzel →
          </Link>
        </article>

        <article className="flex flex-col gap-5 rounded-token border border-line bg-surface p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Image src="/images/nora-icon.png" alt="" width={48} height={48} className="rounded-xl" />
              <h2 className="m-0 text-[28px] font-semibold tracking-[-0.02em]">Nora</h2>
              <span className="rounded-btn bg-brand-soft px-2 py-1 font-mono text-[11px] text-brand">NEW</span>
            </div>
            <span className="rounded-btn bg-fill px-2.5 py-1.5 font-mono text-[12px] text-muted">For small businesses</span>
          </div>
          <p className="m-0 text-[18px] leading-[1.5] text-muted">
            Your business&apos;s assistant on WhatsApp. Answers customers any time of day and books appointments into Google Calendar.
          </p>
          <div aria-hidden="true" className="rounded-token-sm bg-[#ece5dd] p-4">
            <ChatBubbles />
          </div>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[16px]">
            <Bullet>Answers customers on WhatsApp</Bullet>
            <Bullet>Books straight into Google Calendar</Bullet>
            <Bullet>Hebrew and English</Bullet>
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3.5">
            <Link href="/nora" className="rounded-btn bg-btn px-[22px] py-[13px] text-[16px] font-medium text-btn-fg transition-opacity hover:opacity-90">
              Explore Nora →
            </Link>
            <a href={nora.href} className="text-[15px] text-muted hover:text-ink">{nora.label}</a>
          </div>
        </article>
      </section>

      <section className="bg-[#18201c] text-[#f6f7f5]">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-6 py-16 md:grid-cols-2">
          <div className="flex flex-col gap-3.5">
            <div className="font-mono text-[13px] text-[#7fd08a]">Shipping log</div>
            <h2 className="m-0 text-[clamp(30px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]">We ship every week. Here&apos;s what&apos;s new.</h2>
            <p className="m-0 text-[17px] leading-[1.5] text-[#9aa0a6]">Nora is growing fast. Follow along as we add skills.</p>
          </div>
          <ul className="m-0 flex list-none flex-col p-0">
            {SHIPPING_LOG.map(([product, item]) => (
              <li key={item} className="flex gap-[18px] border-t border-[#2a2d31] py-4 last:border-b">
                <span className="w-[70px] shrink-0 font-mono text-[13px] text-[#9aa0a6]">{product}</span>
                <span className="text-[16px]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-token bg-brand-soft p-8 sm:p-12">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 max-w-[560px] text-[clamp(26px,3vw,34px)] font-semibold tracking-[-0.03em]">Not sure which product fits? Talk to us.</h2>
            <Link href="/about" className="text-[16px]">More about mykka.ai →</Link>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a href="mailto:hello@mykka.ai" className="rounded-btn bg-btn px-6 py-3.5 text-[16px] font-medium text-btn-fg">Contact us</a>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="rounded-btn bg-surface px-6 py-3.5 text-[16px] text-ink">Join Discord ↗</a>
          </div>
        </div>
      </section>
    </>
  )
}
