import type { Locale } from './i18n'

export const INDUSTRY_SLUGS = ['healthcare', 'legal', 'fintech', 'engineering'] as const
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number]

export interface Industry {
  icon: string
  /** One line on the /solutions list. */
  card: string
  metaTitle: string
  metaDescription: string
  name: string
  headline: string
  problem: string
  solution: string
  rules: readonly string[]
  stat?: { num: string; label: string; source: string }
  cta: string
  ctaHref: string
}

const EN: Record<IndustrySlug, Industry> = {
  healthcare: {
    icon: '🏥',
    card: 'Start from a PHI-detection template, then configure exactly what to catch.',
    metaTitle: 'AI DLP for Healthcare Teams — Configurable PHI Protection',
    metaDescription: 'Detect SSNs and common PHI keywords out of the box, then extend coverage with custom rules or the Pretzel Console AI assistant. Built for clinical and healthcare ops teams.',
    name: 'Healthcare',
    headline: 'Configurable PHI protection for clinical and ops teams',
    problem: 'Healthcare employees use ChatGPT to draft patient communications, summarize clinical notes, and research treatments. Without guardrails, PHI — names, DOBs, diagnoses — ends up in AI training data.',
    solution: "Pretzel's Healthcare starter template detects SSNs and common PHI keywords (patient name, date of birth, medical record, diagnosis) out of the box. Extend it to any PHI category with custom keyword, pattern, or entropy rules — or describe what to catch in plain English to the Pretzel Console AI assistant, which proposes ready-to-approve rules for you to review.",
    rules: ['Starter template: SSN detection + PHI keywords, active in minutes', 'Extend to any PHI category with custom keyword, pattern, or entropy rules', 'AI assistant turns a plain-English request into a ready-to-approve rule', 'Rules scoped to your team or org-wide'],
    stat: { num: '94%', label: 'of healthcare organizations reported at least one AI-related data concern in 2025', source: 'American Medical Association AI Survey, 2025' },
    cta: 'Read the HIPAA AI Policy Guide',
    ctaHref: '/blog/hipaa-ai-policy-template',
  },
  legal: {
    icon: '⚖️',
    card: 'Detect attorney-client privilege markers by default, then configure matter-specific protection.',
    metaTitle: 'AI DLP for Legal Teams — Protect Attorney-Client Privilege',
    metaDescription: 'Detect attorney-client privilege markers and SSNs out of the box. Add client names, matter numbers, and filing keywords as custom rules, with the Console AI assistant proposing them for your review.',
    name: 'Legal',
    headline: 'Protect attorney-client privilege in the age of AI',
    problem: 'Associates use AI to draft contracts, research case law, and summarize depositions. Pasting privileged communications into a public AI service can waive attorney-client privilege.',
    solution: "Pretzel's Legal starter template detects attorney-client privilege markers and SSNs out of the box. Add client-name, matter-number, or filing-keyword detection as custom rules — describe them to the Console AI assistant and approve what it proposes, or write the rules yourself.",
    rules: ['Starter template: privilege markers + SSN detection, active in minutes', 'Add client-name or matter-number detection as custom rules', 'AI assistant turns a plain-English request into a ready-to-approve rule', 'Scope rules to the legal team only'],
    stat: { num: '67%', label: 'of Am Law 200 firms lacked a formal AI usage policy as of early 2026', source: 'Thomson Reuters Legal AI Report, 2026' },
    cta: 'Read the Legal AI Usage Policy Guide',
    ctaHref: '/blog/legal-ai-usage-policy',
  },
  fintech: {
    icon: '💳',
    card: 'Detect card numbers by default; configure AML and MNPI protection yourself.',
    metaTitle: 'AI DLP for Fintech Teams — Card Data Detection, Fully Configurable',
    metaDescription: 'Luhn-validated credit card detection is on by default. Configure IBAN, MNPI, and AML detection as custom rules, or let the Pretzel Console AI assistant propose them for your review.',
    name: 'Fintech',
    headline: 'Configure PCI, AML, and trading-data protection in Pretzel',
    problem: 'Finance teams use AI to analyze transactions, draft reports, and model portfolios. Card numbers, account details, and non-public financial information must never reach a third-party AI.',
    solution: "Pretzel detects Luhn-validated credit card numbers out of the box, for every user. IBAN formats, MNPI language, and AML terms aren't pre-built — define them as custom rules, or describe what to catch to the Console AI assistant and approve the rules it proposes.",
    rules: ['Luhn-validated credit card detection — on by default', 'IBAN, account-number, or MNPI patterns as custom rules', 'AI assistant turns "flag insider-trading language" into a ready-to-approve rule', 'Block or warn per team'],
    stat: { num: '$4.5B', label: 'in global financial regulatory fines tied to information security failures in 2025', source: 'BCG Financial Regulatory Fines Report, 2025' },
    cta: 'Read the Fintech AI Risk Guide',
    ctaHref: '/blog/fintech-ai-risk-template',
  },
  engineering: {
    icon: '💻',
    card: 'Catch credentials, API keys, and proprietary code in AI inputs.',
    metaTitle: 'AI DLP for Engineering — Stop Credentials and Code Leaking to AI',
    metaDescription: 'Entropy detection catches API keys, tokens, and database passwords before they reach ChatGPT, Claude, or Gemini — even credentials not in your keyword list.',
    name: 'Engineering',
    headline: 'Stop IP and credentials from leaving your codebase',
    problem: 'Developers paste production configs, API keys, connection strings, and proprietary algorithms into AI coding assistants every day. This is the single most common Pretzel use case.',
    solution: "Pretzel's entropy detection catches API keys and tokens even if they're not in your keyword list. Keyword rules catch specific internal project names, client names, and database schemas.",
    rules: ['High-entropy string detection (API keys, tokens)', 'AWS/GCP/Azure key pattern matching', 'Database connection string patterns', 'Internal project name blocklist'],
    stat: { num: '16+', label: 'named credential and API key formats detected out of the box — plus entropy detection for anything else', source: 'Pretzel baseline detection policy' },
    cta: 'Read the Engineering AI Security Guide',
    ctaHref: '/blog/engineering-ai-security-starter',
  },
}

// Not a translation of the English text: it describes the rules a team gets by choosing Hebrew and
// Israel in the guided setup (backend/src/onboarding/catalog.ts). Entropy rules are not mentioned
// because they are recorded, not enforced. Third-party statistics are left out until they are verified
// (see CONTENT_CLAIMS.md).
const HE: Record<IndustrySlug, Industry> = {
  healthcare: {
    icon: '🏥',
    card: 'כללים מוכנים למזהי מטופלים, סיכומי ביקור ותוצאות מעבדה, בעברית.',
    metaTitle: 'Pretzel לארגוני בריאות — הגנה על מידע רפואי בכלי AI',
    metaDescription: 'כללים מוכנים בעברית לתיקים רפואיים, סיכומי ביקור, תוצאות מעבדה ותעודות זהות, לפני שהם מגיעים ל-ChatGPT, Claude או Gemini.',
    name: 'בריאות',
    headline: 'הגנה על מידע רפואי לצוותים קליניים ומנהליים',
    problem: 'צוותים רפואיים נעזרים ב-AI כדי לנסח הודעות למטופלים, לסכם רשומות ולחפש מידע על טיפולים. בלי הגנה, שמות, תעודות זהות ואבחנות עלולים להגיע לשירות חיצוני.',
    solution: 'בהגדרה הראשונית בוחרים עברית, את האזור ישראל ואת תחום הבריאות, ומקבלים כללים מוכנים למונחים רפואיים בעברית ולמזהים ישראליים. אפשר להוסיף כללים משלכם, או לתאר לעוזר בקונסולה מה צריך לזהות ולאשר את מה שהוא מציע.',
    rules: ['מונחים כמו ״תיק רפואי״, ״סיכום ביקור״, ״סיכום אשפוז״ ו״תוצאות מעבדה״', 'תעודת זהות, דרכון ותאריך לידה כשהם מסומנים בתווית', 'מונחי ביטוח וחיוב כמו ״טופס 17״ ו״הצהרת בריאות״', 'חסימה או אזהרה, לפי צוות או לכל הארגון'],
    cta: 'מדריך למדיניות AI לפי HIPAA (באנגלית)',
    ctaHref: '/blog/hipaa-ai-policy-template',
  },
  legal: {
    icon: '⚖️',
    card: 'זיהוי חומר תחת חיסיון, מספרי תיקים והסכמי סודיות, בעברית.',
    metaTitle: 'Pretzel למשרדי עורכי דין — הגנה על חומר חסוי בכלי AI',
    metaDescription: 'כללים מוכנים בעברית לחיסיון עורך דין-לקוח, מספרי תיקים, הסכמי סודיות ופרטי לקוחות, לפני שהם מגיעים ל-ChatGPT, Claude או Gemini.',
    name: 'משפטים',
    headline: 'שומרים על חיסיון עורך דין-לקוח גם כשעובדים עם AI',
    problem: 'עורכי דין נעזרים ב-AI כדי לנסח חוזים, לחפש פסיקה ולסכם מסמכים. הדבקה של חומר חסוי בשירות AI ציבורי חושפת אותו לגורם חיצוני.',
    solution: 'בהגדרה הראשונית בוחרים עברית, את האזור ישראל ואת התחום המשפטי, ומקבלים כללים מוכנים לסימוני חיסיון, לחומר תחת צו איסור פרסום ולמספרי תיקים. שמות לקוחות ותיקים מוסיפים בעצמכם, או מתארים לעוזר בקונסולה ומאשרים את מה שהוא מציע.',
    rules: ['סימוני חיסיון כמו ״חיסיון עו״ד״, ״חיסיון עורך דין״ ו״דלתיים סגורות״', 'מספרי תיקים בבתי המשפט (ת״א, ת״פ, ע״א, בג״ץ, סע״ש)', 'הסכמי סודיות, מזכרי הבנות והסכמי השקעה', 'שמות לקוחות ותיקים ככללים שלכם, לצוות המשפטי בלבד או לכל הארגון'],
    cta: 'מדריך למדיניות AI במשרד עורכי דין (באנגלית)',
    ctaHref: '/blog/legal-ai-usage-policy',
  },
  fintech: {
    icon: '💳',
    card: 'זיהוי כרטיסי אשראי, פרטי בנק ישראליים, תלושי שכר ומידע פנים.',
    metaTitle: 'Pretzel לצוותי כספים — כרטיסים, חשבונות בנק ומידע פנים',
    metaDescription: 'כללים מוכנים בעברית לכרטיסי אשראי, פרטי בנק וסניף, IBAN, תלושי שכר, טופס 106 ומידע פנים, לפני שהם מגיעים ל-ChatGPT, Claude או Gemini.',
    name: 'פיננסים',
    headline: 'כרטיסים, חשבונות ומידע פנים נשארים אצלכם',
    problem: 'צוותי כספים נעזרים ב-AI כדי לנתח תנועות, לכתוב דוחות ולבנות מודלים. מספרי כרטיסים, פרטי חשבון ונתונים שעוד לא פורסמו לא אמורים להגיע לשירות AI חיצוני.',
    solution: 'בהגדרה הראשונית בוחרים עברית, את האזור ישראל ואת תחום הכספים, ומקבלים כללים מוכנים לכרטיסי אשראי, לפרטי בנק ולמסמכי שכר ומס. אפשר להוסיף כללים משלכם, או לתאר לעוזר בקונסולה מה צריך לזהות ולאשר את מה שהוא מציע.',
    rules: ['מספרי כרטיס אשראי, CVV ו-IBAN', 'פרטי בנק, סניף וחשבון, וח.פ. או עוסק מורשה', 'מונחים כמו ״תלוש שכר״, ״טופס 106״, ״מאזן בוחן״ ו״מידע פנים״', 'חסימה או אזהרה לכל צוות'],
    cta: 'מדריך לסיכוני AI בפינטק (באנגלית)',
    ctaHref: '/blog/fintech-ai-risk-template',
  },
  engineering: {
    icon: '💻',
    card: 'תופסים מפתחות, סיסמאות וקוד קנייני לפני שהם מודבקים ב-AI.',
    metaTitle: 'Pretzel לצוותי פיתוח — מפתחות וקוד לא יוצאים לכלי AI',
    metaDescription: 'זיהוי מפתחות API, טוקנים, מחרוזות חיבור לבסיס נתונים ומפתחות פרטיים לפני שהם מגיעים ל-ChatGPT, Claude או Gemini.',
    name: 'פיתוח',
    headline: 'מפתחות, סיסמאות וקוד קנייני לא יוצאים החוצה',
    problem: 'מפתחים מדביקים בכלי AI קובצי הגדרות, מפתחות API, מחרוזות חיבור וקוד קנייני. מספיק מפתח אחד שנשכח בתוך הקוד.',
    solution: 'Pretzel מזהה פורמטים מוכרים של מפתחות וטוקנים, סיסמאות בקובצי הגדרות ומחרוזות חיבור לבסיסי נתונים. כללי מילים מוסיפים את מה שמיוחד לכם: שמות פרויקטים פנימיים, לקוחות ומערכות.',
    rules: ['מפתחות של AWS, Google, Azure, OpenAI, GitHub, Slack ו-Stripe', 'מחרוזות חיבור לבסיס נתונים ומפתחות פרטיים', 'כתובות IP ושמות שרתים פנימיים', 'רשימה של שמות פרויקטים פנימיים, גם בעברית'],
    cta: 'מדריך אבטחת AI לצוותי פיתוח (באנגלית)',
    ctaHref: '/blog/engineering-ai-security-starter',
  },
}

export function industries(locale: Locale): Record<IndustrySlug, Industry> {
  return locale === 'he' ? HE : EN
}

export function isIndustry(slug: string): slug is IndustrySlug {
  return (INDUSTRY_SLUGS as readonly string[]).includes(slug)
}
