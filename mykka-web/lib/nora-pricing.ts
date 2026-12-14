import { translator, type Locale } from './i18n'
import type { PricingFaqItem } from './pricing-faq'

/**
 * Toggle for the launch pilot banner and strikethrough prices.
 * Flip to false once the first 10 founding pilot businesses are filled.
 */
export const NORA_PILOT_ACTIVE = true

/**
 * Nora's packages. Monthly, in shekels, before VAT, no setup fee.
 * Keep in step with PLAN_DEFAULT_PRICE_NIS and PLAN_FEATURES in the Nora repo (src/domain/types.ts).
 */
export interface NoraPlan {
  id: 'starter' | 'growth' | 'team'
  name: string
  /** Standard monthly price (ILS, before VAT). */
  price: number
  /** Launch pilot monthly price locked for 6 months (ILS, before VAT). */
  pilotPrice: number
  recommended?: boolean
  forWhom: string
  /** Shown above the list when the package builds on another one. */
  includes?: string
  features: readonly string[]
}

export interface NoraPilotOffer {
  badge: string
  headline: string
  body: string
}

export function noraPilotOffer(locale: Locale): NoraPilotOffer {
  const t = translator(locale)
  return {
    badge: t('Launch pilot · first 10 businesses', 'פיילוט השקה · 10 עסקים ראשונים'),
    headline: t(
      '14-day free trial + founder pricing locked for 6 months',
      'שבועיים ניסיון חינם + מחיר מייסדים נעול ל-6 חודשים',
    ),
    body: t(
      'No setup fee and no commitment. Launch rates apply to the first 10 businesses only.',
      'בלי דמי הקמה ובלי התחייבות. מחירי ההשקה זמינים ל-10 העסקים הראשונים בלבד.',
    ),
  }
}

/** Active displayed price for structured data and summaries. */
export function activePlanPrice(plan: Pick<NoraPlan, 'price' | 'pilotPrice'>): number {
  return NORA_PILOT_ACTIVE ? plan.pilotPrice : plan.price
}

export function noraPlans(locale: Locale): NoraPlan[] {
  const t = translator(locale)
  return [
    {
      id: 'starter',
      name: t('Starter', 'בסיס חכם'),
      price: 149,
      pilotPrice: 99,
      forWhom: t(
        'Bookings, voice notes and reminders on WhatsApp, without the phone calls.',
        'תורים, הודעות קוליות ותזכורות בוואטסאפ, בלי טלפונים.',
      ),
      features: [
        t('Books, moves and cancels at any hour, into Google Calendar', 'קובעת, מזיזה ומבטלת בכל שעה, ישר ליומן Google'),
        t('Understands voice notes and images', 'מבינה הודעות קוליות ותמונות'),
        t('Day-before reminder with confirm or cancel buttons', 'תזכורת יום לפני עם כפתור אישור או ביטול'),
        t('Answers questions about prices, hours and policies', 'עונה על שאלות על מחירים, שעות ומדיניות'),
        t('Approve bookings with one tap', 'אישור תורים בלחיצה אחת'),
        t('Morning summary, dashboard and schedule by message', 'סיכום בוקר, דשבורד וניהול היומן בהודעה'),
      ],
    },
    {
      id: 'growth',
      name: t('Growth', 'צמיחה'),
      price: 229,
      pilotPrice: 149,
      recommended: true,
      forWhom: t(
        'Fills cancelled slots and brings customers back.',
        'ממלאת תורים שהתבטלו ומחזירה לקוחות.',
      ),
      includes: t('Everything in Starter, plus:', 'כל מה שבבסיס חכם, ועוד:'),
      features: [
        t('Waitlist: a freed slot is offered automatically', 'רשימת המתנה: תור שהתפנה מוצע אוטומטית'),
        t('Invites back customers who have not visited in a while', 'מזמינה חזרה לקוחות שלא ביקרו זמן מה'),
        t('Asks for a Google review, once per customer', 'מבקשת ביקורת בגוגל, פעם אחת לכל לקוח'),
        t('Deposit request with your own payment link (Bit, PayBox or Grow)', 'בקשת מקדמה עם קישור התשלום שלכם (ביט, פייבוקס או Grow)'),
        t('Monthly ROI report', 'דוח ביצועים חודשי'),
      ],
    },
    {
      id: 'team',
      name: t('Clinic & Team', 'צוות וקליניקה'),
      price: 349,
      pilotPrice: 229,
      forWhom: t(
        'For multi-staff clinics, barbershops and group class studios.',
        'לקליניקות, מספרות צוות וסטודיו לשיעורים קבוצתיים.',
      ),
      includes: t('Everything in Growth, plus:', 'כל מה שבצמיחה, ועוד:'),
      features: [
        t('Up to 3 staff calendars (+₪49 per extra staff member)', 'עד 3 יומני צוות (+₪49 לכל איש צוות נוסף)'),
        t('Group classes: sign-up with place limits, waitlist and fixed weekly places', 'שיעורים קבוצתיים: הרשמה עם הגבלת מקומות, רשימת המתנה ומקומות קבועים'),
        t('Priority WhatsApp support and guided FAQ setup', 'תמיכה אישית בוואטסאפ ואפיון מלא של השאלות הנפוצות'),
      ],
    },
  ]
}

export function noraPricingFaq(locale: Locale): PricingFaqItem[] {
  const t = translator(locale)
  return [
    {
      question: t('How does the launch pilot work?', 'איך עובד פיילוט ההשקה?'),
      answer: t(
        'The first 10 businesses get a 14-day free trial with full setup, then lock in the launch rate (₪99, ₪149 or ₪229 a month) for 6 months with no commitment. After 6 months, standard rates apply (₪149, ₪229 or ₪349).',
        '10 העסקים הראשונים מקבלים שבועיים ניסיון חינם כולל הקמה מלאה, ולאחר מכן מחיר השקה נעול ל-6 חודשים (₪99, ₪149 או ₪229 לחודש) בלי התחייבות. אחרי 6 חודשים עוברים למחיר הרגיל (₪149, ₪229 או ₪349).',
      ),
    },
    {
      question: t('Is there a setup fee?', 'יש דמי הקמה?'),
      answer: t('No. Setup is included and you pay only the monthly price.', 'לא. ההקמה כלולה ומשלמים רק את המחיר החודשי.'),
    },
    {
      question: t('Do the prices include VAT?', 'המחירים כוללים מע״מ?'),
      answer: t('No. VAT is added to the prices shown.', 'לא. למחירים שמופיעים כאן מתווסף מע״מ.'),
    },
    {
      question: t('Is there a usage limit?', 'יש הגבלת שימוש?'),
      answer: t(
        'Each package includes a monthly fair-use allowance for AI and messages. If your business approaches it, Nora alerts you so we can raise the limit or switch packages without surprises.',
        'לכל חבילה יש תקרת שימוש הוגן חודשית ל-AI ולהודעות. אם העסק מתקרב אליה, נורה מעדכנת אתכם מראש כדי שנגדיל תקרה או נעבור חבילה בלי הפתעות.',
      ),
    },
    {
      question: t('Can I change packages or cancel?', 'אפשר להחליף חבילה או לבטל?'),
      answer: t('Yes. Write to us at any time to switch packages or cancel before the next month.', 'כן. כתבו לנו בכל שלב כדי להחליף חבילה או לבטל לפני החודש הבא.'),
    },
    {
      question: t('Can I use my existing WhatsApp Business number?', 'אפשר להשתמש במספר WhatsApp Business הקיים?'),
      answer: t(
        "Connecting a dedicated business number is included in setup. Connecting an existing WhatsApp Business number depends on Meta's approval and availability for your account.",
        'חיבור מספר עסקי ייעודי כלול בהקמה. חיבור מספר WhatsApp Business קיים תלוי באישור וזמינות של Meta לחשבון שלכם.',
      ),
    },
  ]
}
