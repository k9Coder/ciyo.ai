import type { Locale } from './i18n'

export interface PricingFaqItem {
  question: string
  answer: string
}

// Single source for both the visible pilot FAQ on /pricing and its FAQPage JSON-LD
// so structured data always matches visible page content.
const PILOT_EN: PricingFaqItem[] = [
  {
    question: 'How much does Pretzel AI DLP cost during early access?',
    answer:
      'Pretzel is free during the pilot for up to 50 members per organization, with no cap on scans and all rule kinds included. Pricing will be announced with advance notice before anything changes.',
  },
  {
    question: 'Does Pretzel store the contents of AI prompts?',
    answer:
      'The full text of a prompt is never stored. Pretzel records which rule fired, which AI site, and which member triggered the event. For rules configured to report matched content, a short excerpt is stored in your organization’s audit log.',
  },
]

const PILOT_HE: PricingFaqItem[] = [
  {
    question: 'כמה עולה Pretzel בתקופת הפיילוט?',
    answer:
      'Pretzel חינם בתקופת הפיילוט, עד 50 אנשים בארגון, בלי הגבלת סריקות ועם כל סוגי הכללים. על מחירים נודיע מראש, לפני שמשהו משתנה.',
  },
  {
    question: 'האם Pretzel שומר את תוכן הפרומפטים?',
    answer:
      'הטקסט המלא של הפרומפט לא נשמר. Pretzel רושם איזה כלל הופעל, באיזה אתר ואצל מי. בכללים שהוגדרו לדיווח מפורט נשמר ביומן של הארגון גם קטע קצר מהטקסט שזוהה.',
  },
]

export function pilotFaq(locale: Locale): PricingFaqItem[] {
  return locale === 'he' ? PILOT_HE : PILOT_EN
}
