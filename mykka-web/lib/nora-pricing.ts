import { translator, type Locale } from './i18n'
import type { PricingFaqItem } from './pricing-faq'

/**
 * Nora's packages. Prices and contents follow PLAN_DEFAULT_PRICE_NIS and PLAN_FEATURES in the Nora repo
 * (src/domain/types.ts). Monthly, in shekels, before VAT, no setup fee. Change them together.
 */
export interface NoraPlan {
  id: 'basic' | 'pro' | 'barbers' | 'studios'
  name: string
  price: number
  forWhom: string
  /** Shown above the list when the package builds on another one. */
  includes?: string
  features: readonly string[]
}

export function noraPlans(locale: Locale): NoraPlan[] {
  const t = translator(locale)
  const voice = t('Understands voice notes', 'מבינה הודעות קוליות')
  const report = t('Monthly report', 'דוח חודשי')
  const review = t('Asks for a Google review, once per customer', 'מבקשת ביקורת בגוגל, פעם אחת לכל לקוח')
  const staff = t('Several staff members, a calendar for each', 'כמה אנשי צוות, יומן לכל אחד')
  return [
    {
      id: 'basic', name: t('Basic', 'בסיס'), price: 199,
      forWhom: t('Bookings on WhatsApp, without the phone calls.', 'תורים בוואטסאפ, בלי טלפונים.'),
      features: [
        t('Books, moves and cancels at any hour, into Google Calendar', 'קובעת, מזיזה ומבטלת בכל שעה, ישר ליומן Google'),
        t('Reminder the day before', 'תזכורת יום לפני'),
        t('Answers questions about prices, hours and policies', 'עונה על שאלות על מחירים, שעות ומדיניות'),
        t('Approve bookings with one tap', 'אישור תורים בלחיצה אחת'),
        t('Morning summary, and your schedule by message', 'סיכום בוקר וניהול היומן בהודעה'),
      ],
    },
    {
      id: 'pro', name: 'Pro', price: 349,
      forWhom: t('Fills cancelled slots and brings customers back.', 'ממלאת תורים שהתבטלו ומחזירה לקוחות.'),
      includes: t('Everything in Basic, plus:', 'כל מה שבבסיס, ועוד:'),
      features: [
        t('Customers confirm or cancel from the reminder', 'הלקוח מאשר או מבטל ישר מהתזכורת'),
        t('Waitlist: a freed slot is offered automatically', 'רשימת המתנה: תור שהתפנה מוצע אוטומטית'),
        t('Invites back customers who have not visited in a while', 'מזמינה חזרה לקוחות שלא ביקרו זמן מה'),
        voice, report, review,
      ],
    },
    {
      id: 'barbers', name: t('Barbershops', 'מספרות'), price: 399,
      forWhom: t('For a shop with more than one chair.', 'למספרה עם יותר מכיסא אחד.'),
      includes: t('Everything in Pro, plus:', 'כל מה שב-Pro, ועוד:'),
      features: [
        staff,
        t('Deposit request with your own payment link (Bit, PayBox or Grow)', 'בקשת מקדמה עם קישור התשלום שלכם (ביט, פייבוקס או Grow)'),
      ],
    },
    {
      id: 'studios', name: t('Studios', 'סטודיו'), price: 399,
      forWhom: t('For group classes: Pilates, yoga, fitness.', 'לשיעורים קבוצתיים: פילאטיס, יוגה, כושר.'),
      includes: t('Everything in Basic, plus:', 'כל מה שבבסיס, ועוד:'),
      features: [
        t('Class sign-up by message, with a limit on places', 'הרשמה לשיעורים בהודעה, עם הגבלת מקומות'),
        t('Class reminders and a waitlist for full classes', 'תזכורות לשיעור ורשימת המתנה לשיעור מלא'),
        staff, voice, report, review,
      ],
    },
  ]
}

export function noraPricingFaq(locale: Locale): PricingFaqItem[] {
  const t = translator(locale)
  return [
    {
      question: t('Is there a setup fee?', 'יש דמי הקמה?'),
      answer: t('No. You pay only the monthly price.', 'לא. משלמים רק את המחיר החודשי.'),
    },
    {
      question: t('Do the prices include VAT?', 'המחירים כוללים מע״מ?'),
      answer: t('No. VAT is added to the prices shown.', 'לא. למחירים שמופיעים כאן מתווסף מע״מ.'),
    },
    {
      question: t('Is there a usage limit?', 'יש הגבלת שימוש?'),
      answer: t(
        'Each package has a monthly limit on AI use. If your business reaches it, Nora tells you, and until the next month or a higher limit your customers get a short fixed reply instead of a conversation.',
        'לכל חבילה יש תקרה חודשית לשימוש ב-AI. אם העסק מגיע אליה, נורה מעדכנת אתכם, ועד החודש הבא או עד שמגדילים את התקרה הלקוחות מקבלים תשובה קצרה וקבועה במקום שיחה.',
      ),
    },
    {
      question: t('Can I change packages?', 'אפשר להחליף חבילה?'),
      answer: t('Yes. Write to us and we will switch it for you.', 'כן. כתבו לנו ונחליף לכם.'),
    },
    {
      question: t('Can I use my existing WhatsApp Business number?', 'אפשר להשתמש במספר WhatsApp Business הקיים?'),
      answer: t(
        "Not yet. We connect a dedicated number for your business. Using an existing number depends on Meta's approval.",
        'עדיין לא. אנחנו מחברים מספר ייעודי לעסק. שימוש במספר קיים תלוי באישור של Meta.',
      ),
    },
  ]
}
