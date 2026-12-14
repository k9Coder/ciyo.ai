import { localizedPath, translator, type Locale } from './i18n'
import { APP_URL, IS_PILOT_MODE, NORA_CONTACT, NORA_LIVE, NORA_URL } from './config'

// Primary call to action across the site. During the pilot people join through the pricing page
// (which explains the pilot); otherwise they go straight into onboarding.
export function primaryCta(locale: Locale = 'en'): { label: string; href: string } {
  const t = translator(locale)
  return IS_PILOT_MODE
    ? { label: t('Join the pilot', 'הצטרפות לפיילוט'), href: localizedPath('/pricing', locale) }
    : { label: t('Start free', 'להתחיל בחינם'), href: `${APP_URL}/onboarding` }
}

// What the pilot includes today: the backend `pilot` plan (backend/src/billing/limits.ts) caps seats
// at 50, leaves scans uncapped, and enables every rule kind. Keep this in step with that plan.
export function pilotTerms(locale: Locale = 'en'): string {
  return translator(locale)('up to 50 people, no cap on scans', 'עד 50 אנשים, בלי הגבלת סריקות')
}

// Nora's call to action: the app once nora.mykka.ai is live, email until then.
export function noraCta(locale: Locale = 'en'): { label: string; href: string } {
  const t = translator(locale)
  return NORA_LIVE
    ? { label: t('Open Nora', 'לפתוח את נורה'), href: NORA_URL }
    : { label: t('Get Nora', 'רוצים את נורה'), href: NORA_CONTACT }
}
