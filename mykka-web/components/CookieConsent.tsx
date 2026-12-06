'use client'

import Link from 'next/link'
import { clearConsentDecision, setConsentDecision, useCookieConsent } from '@/lib/consent'
import { env } from '@/lib/env'

const HAS_OPTIONAL_TRACKERS = Boolean(
  env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
  env.NEXT_PUBLIC_META_PIXEL_ID ||
  env.NEXT_PUBLIC_LOGROCKET_ID,
)

export function CookieConsent() {
  const consent = useCookieConsent()

  if (!HAS_OPTIONAL_TRACKERS || consent !== 'unset') return null

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 right-4 left-4 z-50 mx-auto max-w-[440px] rounded-token border border-line bg-surface p-5 shadow-(--shadow) sm:left-auto"
    >
      <p className="m-0 text-[14px] font-semibold text-ink">Cookie preferences</p>
      <p className="mt-1.5 mb-4 text-[13px] leading-[1.5] text-muted">
        We use optional analytics and session-replay cookies (Google Analytics, Meta Pixel, and
        LogRocket) to measure marketing and improve the site. Essential site functions work without
        them.{' '}
        <Link href="/privacy" className="text-ink underline underline-offset-2">
          Privacy Policy
        </Link>
      </p>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setConsentDecision('declined')}
          className="cursor-pointer rounded-btn border border-line bg-transparent px-3.5 py-2 text-[13px] font-medium text-ink transition-colors hover:border-ink"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => setConsentDecision('accepted')}
          className="cursor-pointer rounded-btn bg-btn px-4 py-2 text-[13px] font-medium text-btn-fg transition-opacity hover:opacity-90"
        >
          Accept
        </button>
      </div>
    </aside>
  )
}

export function CookieSettingsButton() {
  if (!HAS_OPTIONAL_TRACKERS) return null

  return (
    <button
      type="button"
      onClick={clearConsentDecision}
      className="cursor-pointer border-0 bg-transparent p-0 text-[13px] text-muted transition-colors hover:text-ink"
    >
      Cookie settings
    </button>
  )
}
