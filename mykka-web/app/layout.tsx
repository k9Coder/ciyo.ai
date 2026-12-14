import type { Metadata } from 'next'
import { Familjen_Grotesk, Geist_Mono, IBM_Plex_Sans_Hebrew, JetBrains_Mono, Public_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { LocaleRoot } from '@/components/layout/LocaleRoot'
import { LocaleScript } from '@/components/layout/LocaleScript'
import { ThemeScript } from '@/components/layout/ThemeScript'
import { LogRocketInit } from '@/components/LogRocketInit'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { MetaPixel } from '@/components/MetaPixel'
import { CookieConsent } from '@/components/CookieConsent'
import { PRETZEL_VISIBLE } from '@/lib/config'
import { DEFAULT_OG_IMAGE } from '@/lib/metadata'

// Light theme = Familjen Grotesk + Geist Mono, dark theme = Public Sans + JetBrains Mono.
const familjen = Familjen_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-familjen' })
const geistMono = Geist_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-geist-mono' })
const publicSans = Public_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-public' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains' })
// Hebrew pages only. Not preloaded, so English pages never download it.
const plexHebrew = IBM_Plex_Sans_Hebrew({ subsets: ['hebrew', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex-hebrew', preload: false })

export const metadata: Metadata = {
  title: PRETZEL_VISIBLE
    ? { default: 'Pretzel by mykka.ai — AI Prompt Data Loss Prevention', template: '%s | Pretzel' }
    : { default: 'mykka.ai', template: '%s | mykka.ai' },
  description: !PRETZEL_VISIBLE ? 'Nora by mykka.ai manages appointments, calendar and clients on WhatsApp for service businesses.' : 'Stop your team from leaking sensitive data to ChatGPT, Claude, and Gemini. Pretzel intercepts AI prompts in real time — blocking PII, secrets, and IP before they leave the browser.',
  metadataBase: new URL('https://mykka.ai'),
  ...(PRETZEL_VISIBLE && { alternates: { types: { 'application/rss+xml': 'https://mykka.ai/feed.xml' } } }),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mykka.ai',
    siteName: 'mykka.ai',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', creator: '@mykka_ai', images: [DEFAULT_OG_IMAGE.url] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${familjen.variable} ${geistMono.variable} ${publicSans.variable} ${jetbrains.variable} ${plexHebrew.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <LocaleScript />
      </head>
      <body>
        <LogRocketInit />
        <LocaleRoot>
          <Header />
          <main>{children}</main>
          <Footer />
          <CookieConsent />
        </LocaleRoot>
        <Analytics />
        <GoogleAnalytics />
        <MetaPixel />
      </body>
    </html>
  )
}
