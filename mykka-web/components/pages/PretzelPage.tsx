import { Hero } from '@/components/sections/Hero'
import { FactsStrip } from '@/components/sections/FactsStrip'
import { PretzelWalkthrough } from '@/components/sections/PretzelWalkthrough'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { ProductParts } from '@/components/sections/ProductParts'
import { TeamsStrip } from '@/components/sections/TeamsStrip'
import { DiscordCard } from '@/components/sections/DiscordCard'
import { CTABanner } from '@/components/sections/CTABanner'
import type { Locale } from '@/lib/i18n'

export function PretzelPage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <FactsStrip locale={locale} />
      <PretzelWalkthrough locale={locale} />
      <HowItWorks locale={locale} />
      <ProductParts locale={locale} />
      <TeamsStrip locale={locale} />
      <DiscordCard locale={locale} />
      <CTABanner locale={locale} />
    </>
  )
}
