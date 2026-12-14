import type { Locale } from './i18n'
import type { PricingFaqItem } from './pricing-faq'

// The questions on /product. The English list also feeds that page's FAQPage JSON-LD.
const EN: PricingFaqItem[] = [
  {
    question: 'What is Pretzel?',
    answer: 'Pretzel is a browser extension and a desktop app that prevent employees from accidentally sending sensitive data to AI tools like ChatGPT, Claude, and Gemini. It checks every AI prompt before it is submitted — scanning the text for personally identifiable information (PII), source code, API keys, credentials, and other sensitive content your organization needs to protect. When Pretzel detects a policy violation, it stops the prompt and shows the user exactly what was caught. Unlike traditional data loss prevention solutions that operate at the network level, Pretzel stops leaks at the source, before any data is transmitted. Security administrators manage protection policies through Pretzel Console, a centralized dashboard where teams define custom detection rules, publish policy updates across the organization, and review an audit log of blocked and flagged events.',
  },
  {
    question: 'How does Pretzel detect sensitive data in AI prompts?',
    answer: 'Pretzel uses four detection methods running locally on the device (in the browser extension and Pretzel Desktop). Pattern matching catches known formats: Social Security numbers, credit card numbers, IBAN codes, email addresses, and phone numbers. Entropy detection identifies API keys, tokens, and passwords by their statistical randomness — catching credentials even if they are not in your keyword list. Keyword and dictionary rules block custom terms your organization defines: client names, internal project codenames, and regulated terms. Score-based rules combine multiple signals to flag prompts that are borderline individually but sensitive in combination. All detection runs before the prompt is submitted — full prompt text is never sent to mykka.ai servers.',
  },
  {
    question: 'Does Pretzel send prompt content to mykka.ai servers?',
    answer: 'Full prompt text is never transmitted to or stored on mykka.ai servers. Detection runs locally on the device before the prompt is sent. What is transmitted to the backend: policy update checks (pulling the compiled policy snapshot), and scan event metadata for your audit log and analytics — specifically which rule triggered, which AI site, which member triggered it, and what action was taken. For rules explicitly configured with rich reporting, a short excerpt of the matched text is also stored in your organization’s audit log so admins can review it; lower report levels send no excerpt.',
  },
  {
    question: 'What AI tools does Pretzel work with?',
    answer: 'Pretzel works on ChatGPT (chatgpt.com), Claude (claude.ai), and Gemini (gemini.google.com) out of the box. The extension can also be configured for additional browser-based AI sites using custom CSS selectors when the domain is authorized in the extension manifest.',
  },
  {
    question: 'What is AI DLP (AI Data Loss Prevention)?',
    answer: 'AI DLP — Artificial Intelligence Data Loss Prevention — is a category of security software designed to prevent employees from sharing sensitive organizational data with AI tools and large language models. As tools like ChatGPT, Claude, and Gemini became standard in the workplace, organizations face a new class of data leakage risk: employees pasting customer PII, source code, financial records, legal documents, and credentials into AI chat interfaces. Traditional DLP solutions were built for email, file transfers, and removable media — they cannot intercept browser-based AI prompt submissions. AI DLP tools close this gap by monitoring and blocking sensitive content at the point of input, before a prompt reaches the AI provider\'s servers. Policy-based AI DLP platforms allow security administrators to define what constitutes sensitive data, enforce different rules for different teams, and maintain audit trails for regulatory compliance.',
  },
  {
    question: 'How is browser-native AI DLP different from network DLP?',
    answer: 'Browser-native AI DLP operates inside the web browser, intercepting prompts before they are submitted — before any data leaves the user\'s device. Network-level DLP tools sit between the corporate network and the internet, inspecting traffic after it has already been sent from the browser. Network DLP cannot inspect encrypted HTTPS traffic without complex TLS inspection setups, which are difficult to maintain and can break modern web applications. Browser-native DLP like Pretzel operates at the point of input, reading the prompt text exactly as the user typed it — before encryption occurs. It also requires no network configuration changes, no proxy setup, and no IT infrastructure modifications for the browser extension. Administrators configure and publish policies centrally through the Pretzel Console.',
  },
]

// Hebrew answers describe what Hebrew-speaking teams get. Only rules that are enforced are promised:
// patterns and word lists. Entropy and score rules are left out because `packages/detect` records
// them without acting on them.
const HE: PricingFaqItem[] = [
  {
    question: 'מה זה Pretzel?',
    answer: 'Pretzel הוא תוסף לדפדפן ואפליקציה למחשב שעוזרים לעובדים לא לשלוח בטעות מידע רגיש לכלי AI כמו ChatGPT, Claude ו-Gemini. הוא בודק את הפרומפט לפני השליחה ומחפש פרטים אישיים, סיסמאות, מפתחות גישה ומידע אחר שהארגון רוצה להגן עליו. כשהוא מוצא משהו שהמדיניות לא מאפשרת, הוא עוצר ומראה בדיוק מה נמצא. את המדיניות מנהלים במקום אחד, ב-Pretzel Console: מגדירים כללים, מפרסמים אותם לכל הארגון ורואים יומן של מה שנחסם.',
  },
  {
    question: 'איך Pretzel מזהה מידע רגיש?',
    answer: 'הזיהוי רץ על המכשיר, לפני שהפרומפט נשלח. כללי תבנית מזהים פורמטים מוכרים: מספרי כרטיס אשראי, IBAN, מפתחות גישה וסיסמאות. כללי מילים מזהים מונחים שהגדרתם: שמות לקוחות, שמות פרויקטים או מונחים מקצועיים, גם בעברית וגם עם אותיות שימוש כמו ב, ל או ה. הטקסט המלא של הפרומפט לא נשלח לשרתים של mykka.ai.',
  },
  {
    question: 'האם זה עובד בעברית ועם פרטים ישראליים?',
    answer: 'כן. בהגדרה הראשונית אפשר לבחור עברית ואת האזור ישראל. אז נוספים כללים לתעודת זהות, לדרכון, לח.פ. או עוסק מורשה ולפרטי בנק, סניף וחשבון, לצד מונחים בעברית לפי התחום שלכם. מספר תעודת זהות מזוהה כשהוא מופיע אחרי תווית כמו ״ת.ז.״ או ״תעודת זהות״. חלון האזהרה עצמו וקונסולת הניהול הם כרגע באנגלית.',
  },
  {
    question: 'האם תוכן הפרומפטים נשלח לשרתים של mykka.ai?',
    answer: 'הטקסט המלא של הפרומפט לא נשלח לשרתים שלנו ולא נשמר בהם. מה שכן נשלח: בדיקות אם יש עדכון למדיניות, ופרטי אירוע ליומן ולנתונים: איזה כלל הופעל, באיזה אתר, אצל מי ומה נעשה. בכללים שהוגדרו לדיווח מפורט נשמר ביומן של הארגון גם קטע קצר מהטקסט שזוהה, כדי שמנהלים יוכלו לבדוק אותו. ברמות דיווח נמוכות יותר לא נשלח קטע.',
  },
  {
    question: 'עם אילו כלי AI זה עובד?',
    answer: 'Pretzel עובד עם ChatGPT (chatgpt.com), Claude (claude.ai) ו-Gemini (gemini.google.com). אפשר להגדיר אתרי AI נוספים בדפדפן, בתנאי שהתוסף מורשה לפעול בהם.',
  },
  {
    question: 'במה זה שונה מ-DLP ברמת הרשת?',
    answer: 'DLP ברמת הרשת בודק את התעבורה אחרי שהיא כבר יצאה מהדפדפן, וכדי לקרוא תעבורה מוצפנת הוא צריך מערך פענוח מורכב. Pretzel קורא את הפרומפט כמו שהוא נכתב, לפני ההצפנה ולפני השליחה. התוסף לא דורש פרוקסי ולא שינויים ברשת.',
  },
]

export function productFaq(locale: Locale): PricingFaqItem[] {
  return locale === 'he' ? HE : EN
}
