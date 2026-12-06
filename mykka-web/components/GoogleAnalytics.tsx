'use client'

import Script from 'next/script'
import { useCookieConsent } from '@/lib/consent'
import { env } from '@/lib/env'

export function GoogleAnalytics() {
  const id = env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  const consent = useCookieConsent()

  if (!id || consent !== 'accepted') return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');
        `}
      </Script>
    </>
  )
}
