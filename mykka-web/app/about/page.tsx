import Link from 'next/link'
import type { Metadata } from 'next'
import { CHROME_WEB_STORE_URL } from '@/lib/config'
import { buildSocialMetadata } from '@/lib/metadata'

export const metadata: Metadata = {
  title: 'About mykka.ai — The Team Behind Pretzel AI DLP',
  description: 'mykka.ai was founded to solve a problem its team lived firsthand: employees pasting source code and credentials into public AI tools with no guardrails in place. We build Pretzel — browser-native AI DLP for teams.',
  alternates: { canonical: 'https://mykka.ai/about' },
  ...buildSocialMetadata({
    title: 'About mykka.ai — The Team Behind Pretzel',
    description: 'An independent team building practical on-device AI data loss prevention people actually use.',
    path: '/about',
  }),
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: 'https://mykka.ai/about',
  name: 'About mykka.ai',
  description: 'mykka.ai builds Pretzel, a browser-native AI data loss prevention platform for enterprise security teams.',
  mainEntity: {
    '@id': 'https://mykka.ai/#org',
    '@type': 'Organization',
    name: 'mykka.ai',
    url: 'https://mykka.ai',
    logo: { '@type': 'ImageObject', url: 'https://mykka.ai/images/logo.png', width: 512, height: 512 },
    foundingDate: '2024',
    description: 'mykka.ai builds Pretzel — a Chrome browser extension that prevents employees from sending sensitive data to AI tools like ChatGPT, Claude, and Gemini.',
    sameAs: ['https://www.linkedin.com/company/mykka-ai', 'https://twitter.com/mykka_ai'],
    contactPoint: { '@type': 'ContactPoint', email: 'hello@mykka.ai', contactType: 'customer support' },
  },
}

export default function AboutPage() {
  return (
    <div className="px-6 py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-2xl">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-brand">About</p>
        <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-ink">Built for the AI-era by people who lived the problem</h1>
        <div className="space-y-4 text-[15px] leading-relaxed text-muted">
          <p>We watched teams at fast-growing companies adopt ChatGPT overnight — and watched their security teams scramble to catch up. Existing DLP tools weren&apos;t built for a world where every employee has a direct line to a public AI model.</p>
          <p>Pretzel started as a simple Chrome extension to block PII from leaving the browser. It&apos;s grown into a full policy platform that lets security teams configure, enforce, and audit AI usage across their entire organization.</p>
          <p>We&apos;re an independent team building the tool we wished existed.</p>
        </div>
        <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
          <p className="text-[14px] font-semibold text-ink">How we verify our claims</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            You can inspect the published extension on the{' '}
            <a href={CHROME_WEB_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-2">
              Chrome Web Store
            </a>
            , tour the product on{' '}
            <Link href="/product" className="text-ink underline underline-offset-2">/product</Link>,
            or read our plain-English data architecture and early-access status on{' '}
            <Link href="/security" className="text-ink underline underline-offset-2">/security</Link>.
          </p>
        </div>
        <div className="mt-6 rounded-2xl border border-brand bg-brand-soft p-6">
          <p className="text-[14px] font-semibold text-ink">Want to talk?</p>
          <p className="mt-1 text-[13px] text-muted">
            General: <a href="mailto:hello@mykka.ai" className="text-ink underline underline-offset-2">hello@mykka.ai</a> ·
            Security: <a href="mailto:security@mykka.ai" className="text-ink underline underline-offset-2">security@mykka.ai</a> ·
            Privacy: <a href="mailto:privacy@mykka.ai" className="text-ink underline underline-offset-2">privacy@mykka.ai</a>
          </p>
        </div>
      </div>
    </div>
  )
}
