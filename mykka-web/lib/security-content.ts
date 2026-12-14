import type { Locale } from './i18n'
import type { PricingFaqItem } from './pricing-faq'

interface SecurityPoint {
  icon: string
  title: string
  body: string
}

// Every statement here needs evidence in CONTENT_CLAIMS.md. Change both languages together.
const POINTS_EN: SecurityPoint[] = [
  {
    icon: '🔒',
    title: 'Full prompts are never sent to us',
    body: 'Detection runs locally on the device — inside the browser extension for browser-based AI sites, and inside a local loopback proxy for Pretzel Desktop that only inspects traffic to configured AI hosts (ChatGPT, Claude, and Gemini). Non-AI traffic is passed through untouched. When a rule matches, Pretzel records which rule fired, which AI site, and which member triggered it. If the rule is set to report matched content, a short excerpt of the matched text (for example the API key or card number that matched) is also sent and stored in your organisation’s audit log, where your admins can see it. Rules set to a lower report level send no excerpt. The full text of a prompt is never transmitted to or stored on our servers.',
  },
  {
    icon: '🔐',
    title: 'Encryption and token handling',
    body: 'API traffic uses HTTPS. Data at rest is encrypted by our database provider. Your organisation and admin tokens are stored only as bcrypt hashes — we cannot recover them.',
  },
  {
    icon: '🌍',
    title: 'Where your data lives',
    body: 'Our database is hosted on Neon (AWS us-east-1, United States). The backend runs on Render, the website on Vercel, sign-in is handled by Clerk, and application errors go to Sentry. If you use the AI Policy Assistant, your assistant messages are sent to the model provider (Anthropic, OpenAI or Groq). See the Privacy Policy for the full list. We do not currently offer EU data residency.',
  },
  {
    icon: '🧹',
    title: 'Retention',
    body: 'Scan counts and enforcement signals are deleted automatically after 90 days. Audit-log events, including any matched excerpts, are kept while your organisation account is active. During early access there is no automatic expiry on audit-log events; email privacy@mykka.ai and we will delete them on request.',
  },
  {
    icon: '📋',
    title: 'Early access — what we have not done yet',
    body: 'Pretzel is in early access. We have not completed a third-party security audit such as SOC 2, and we do not yet have a standard Data Processing Agreement. If your organisation requires either, tell us at security@mykka.ai — it helps us decide what to prioritise.',
  },
  {
    icon: '🐛',
    title: 'Responsible disclosure',
    body: 'Found a vulnerability? Email security@mykka.ai. We will acknowledge reports as quickly as we can and prioritise critical issues.',
  },
]

const POINTS_HE: SecurityPoint[] = [
  {
    icon: '🔒',
    title: 'הפרומפט המלא לא נשלח אלינו',
    body: 'הזיהוי רץ על המכשיר: בתוך התוסף באתרי AI בדפדפן, ובתוך פרוקסי מקומי ב-Pretzel Desktop, שבודק רק תעבורה לשירותי ה-AI שהוגדרו (ChatGPT, Claude ו-Gemini). תעבורה אחרת עוברת בלי שנוגעים בה. כשכלל מופעל, Pretzel רושם איזה כלל, באיזה אתר ואצל מי. אם הכלל הוגדר לדווח על התוכן שזוהה, נשלח ונשמר ביומן של הארגון גם קטע קצר ממנו (למשל מפתח ה-API או מספר הכרטיס שזוהו), והמנהלים שלכם יכולים לראות אותו. בכללים עם רמת דיווח נמוכה יותר לא נשלח קטע. הטקסט המלא של הפרומפט לא נשלח לשרתים שלנו ולא נשמר בהם.',
  },
  {
    icon: '🔐',
    title: 'הצפנה וטיפול בטוקנים',
    body: 'התקשורת עם השרתים שלנו היא ב-HTTPS. מידע שמור מוצפן אצל ספק בסיס הנתונים שלנו. הטוקנים של הארגון ושל המנהלים נשמרים רק כגיבוב bcrypt, ואין לנו דרך לשחזר אותם.',
  },
  {
    icon: '🌍',
    title: 'איפה המידע נמצא',
    body: 'בסיס הנתונים שלנו נמצא ב-Neon (AWS us-east-1, ארצות הברית). השרת רץ ב-Render, האתר ב-Vercel, הכניסה לחשבון דרך Clerk, ושגיאות נשלחות ל-Sentry. אם משתמשים בעוזר המדיניות, ההודעות אליו נשלחות לספק המודל (Anthropic, OpenAI או Groq). הרשימה המלאה נמצאת במדיניות הפרטיות, באנגלית. כרגע אין אפשרות לשמור את המידע באיחוד האירופי או בישראל.',
  },
  {
    icon: '🧹',
    title: 'כמה זמן המידע נשמר',
    body: 'ספירת הסריקות ונתוני האכיפה נמחקים אוטומטית אחרי 90 יום. אירועים ביומן, כולל קטעים שזוהו, נשמרים כל עוד חשבון הארגון פעיל. בשלב המוקדם הם לא נמחקים אוטומטית. כתבו ל-privacy@mykka.ai ונמחק אותם לבקשתכם.',
  },
  {
    icon: '📋',
    title: 'שלב מוקדם: מה עוד לא עשינו',
    body: 'Pretzel נמצא בשלב מוקדם. עוד לא עברנו ביקורת אבטחה חיצונית כמו SOC 2, ועוד אין לנו הסכם עיבוד מידע (DPA) סטנדרטי. אם הארגון שלכם צריך אחד מהם, כתבו ל-security@mykka.ai. זה עוזר לנו להחליט מה קודם.',
  },
  {
    icon: '🐛',
    title: 'דיווח על פרצות',
    body: 'מצאתם פרצה? כתבו ל-security@mykka.ai. נאשר קבלה מהר ככל שנוכל וניתן עדיפות לבעיות חמורות.',
  },
]

// The English list also feeds the FAQPage JSON-LD on /security, so structured data matches the page.
const FAQ_EN: PricingFaqItem[] = [
  {
    question: 'Does Pretzel store or transmit the content of AI prompts?',
    answer: 'The full text of a prompt is never transmitted to or stored on mykka.ai servers; detection runs locally on the device. Pretzel records which rule fired, which AI site, and which member triggered the event. For rules configured to report matched content, a short excerpt of the matched text is also stored in the organisation’s audit log. What the admin sees depends on each rule’s report level: none, action and site only, who triggered it, or the matched term.',
  },
  {
    question: 'How does Pretzel Desktop inspect AI apps?',
    answer: 'Pretzel Desktop runs a local loopback proxy on the user’s machine that inspects only configured AI provider hosts (ChatGPT, Claude, and Gemini) and passes all other traffic straight through. Detection runs locally on the device using the same policy snapshot as the browser extension; full prompt text never leaves the machine to mykka.ai servers.',
  },
  {
    question: 'What happens if the extension fails?',
    answer: 'It fails open so work isn’t blocked, and the console shows a “protection degraded” alert with the site and reason.',
  },
  {
    question: 'What encryption does Pretzel use?',
    answer: 'API traffic between the extension and the mykka.ai backend uses HTTPS. Data at rest is encrypted by the database provider. Organization and admin tokens are stored only as bcrypt hashes.',
  },
  {
    question: 'Is Pretzel SOC 2 certified?',
    answer: 'No. Pretzel is in early access and has not completed a third-party audit such as SOC 2.',
  },
  {
    question: 'Where is Pretzel data stored?',
    answer: 'The database is hosted on Neon on AWS us-east-1 in the United States. EU data residency is not currently offered.',
  },
]

const FAQ_HE: PricingFaqItem[] = [
  {
    question: 'האם Pretzel שומר או שולח את תוכן הפרומפטים?',
    answer: 'הטקסט המלא של הפרומפט לא נשלח לשרתים של mykka.ai ולא נשמר בהם. הזיהוי רץ על המכשיר. Pretzel רושם איזה כלל הופעל, באיזה אתר ואצל מי. בכללים שהוגדרו לדווח על התוכן נשמר ביומן של הארגון גם קטע קצר ממנו. מה שהמנהלים רואים תלוי ברמת הדיווח של כל כלל: כלום, רק הפעולה והאתר, גם מי הפעיל, או גם הטקסט שזוהה.',
  },
  {
    question: 'איך Pretzel Desktop בודק אפליקציות AI?',
    answer: 'Pretzel Desktop מפעיל פרוקסי מקומי על המחשב, שבודק רק את שירותי ה-AI שהוגדרו (ChatGPT, Claude ו-Gemini) ומעביר את כל השאר כמו שהוא. הזיהוי רץ על המכשיר לפי אותה מדיניות של התוסף, והטקסט המלא לא נשלח לשרתים של mykka.ai.',
  },
  {
    question: 'מה קורה אם התוסף נכשל?',
    answer: 'הפרומפט נשלח בלי בדיקה, כדי לא לעצור את העבודה, והקונסולה מציגה התראה שההגנה נפגעה, עם האתר והסיבה.',
  },
  {
    question: 'איזו הצפנה יש?',
    answer: 'התקשורת בין התוסף לשרתים של mykka.ai היא ב-HTTPS. מידע שמור מוצפן אצל ספק בסיס הנתונים. טוקנים של הארגון ושל המנהלים נשמרים רק כגיבוב bcrypt.',
  },
  {
    question: 'האם יש ל-Pretzel הסמכת SOC 2?',
    answer: 'לא. Pretzel נמצא בשלב מוקדם ועוד לא עבר ביקורת חיצונית כמו SOC 2.',
  },
  {
    question: 'איפה המידע של Pretzel נשמר?',
    answer: 'בבסיס נתונים של Neon, ב-AWS us-east-1 בארצות הברית. כרגע אין אפשרות לשמור אותו באיחוד האירופי או בישראל.',
  },
]

export function securityPoints(locale: Locale): SecurityPoint[] {
  return locale === 'he' ? POINTS_HE : POINTS_EN
}

export function securityFaq(locale: Locale): PricingFaqItem[] {
  return locale === 'he' ? FAQ_HE : FAQ_EN
}
