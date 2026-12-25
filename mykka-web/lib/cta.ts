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

export function noraWhatsappHref(text?: string): string {
  return text ? `${NORA_CONTACT}?text=${encodeURIComponent(text)}` : NORA_CONTACT
}

// Nora's call to action: the app once nora.mykka.ai is live, WhatsApp chat until then.
export function noraCta(locale: Locale = 'en'): { label: string; href: string } {
  const t = translator(locale)
  return NORA_LIVE
    ? { label: t('Open Nora', 'לפתוח את נורה'), href: NORA_URL }
    : {
        label: t('Get Nora', 'רוצים את נורה'),
        href: noraWhatsappHref(t("Hi, I'd like to hear about Nora", 'היי, אשמח לשמוע על נורה')),
      }
}

// Plan- or pilot-specific Nora link: app once live, pre-filled WhatsApp message until then.
export function noraPlanHref(locale: Locale = 'en', planName?: string): string {
  if (NORA_LIVE) return NORA_URL
  const t = translator(locale)
  const message = planName
    ? t(
        `Hi, I'd like to start the 14-day free trial for Nora (${planName})`,
        `היי, אשמח להתחיל 14 יום ניסיון חינם בנורה (חבילת ${planName})`,
      )
    : t(
        "Hi, I'd like to claim a spot in the Nora pilot",
        'היי, אשמח לשריין מקום בפיילוט של נורה',
      )
  return noraWhatsappHref(message)
}
