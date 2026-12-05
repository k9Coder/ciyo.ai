import type {
  OnboardingFieldSlug,
  OnboardingPackId,
  OnboardingPosture,
  OnboardingRegion,
  OnboardingTeamSize,
} from '../../types'

export interface Bilingual {
  en: string
  he: string
}

export interface LanguageOption {
  code: string
  native: string
  en: string
  rtl: boolean
  defaultRegion: OnboardingRegion
}

export interface PreviewRule {
  id: string
  name: Bilingual
  kind: 'pattern' | 'keyword' | 'entropy' | 'score'
  action: 'warn' | 'block'
  sample: string
}

export interface RegionOption {
  code: OnboardingRegion
  label: Bilingual
  idSummary: { en: string[]; he: string[] }
  piiRules: PreviewRule[]
  paymentRules?: PreviewRule[]
  contractRules?: PreviewRule[]
  phiRules?: PreviewRule[]
}

export interface SpecialtyOption {
  id: string
  label: Bilingual
  desc: Bilingual
  addPacks: OnboardingPackId[]
  extraRulesByPack?: Partial<Record<OnboardingPackId, PreviewRule[]>>
}

export interface FieldOption {
  slug: OnboardingFieldSlug
  label: Bilingual
  desc: Bilingual
  defaultPacks: OnboardingPackId[]
  relevantPacks: OnboardingPackId[]
  deepDive: {
    specialties: SpecialtyOption[]
    defaultSpecialties: string[]
    extraQuestion: {
      prompt: Bilingual
      options: { id: string; label: Bilingual; addPacks: OnboardingPackId[] }[]
      defaultAnswer: string
    }
  }
}

export interface DataPackOption {
  id: OnboardingPackId
  name: Bilingual
  desc: Bilingual
  defaultAction: 'warn' | 'block'
  rules: PreviewRule[]
  alert: Bilingual
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', native: 'English',  en: 'English', rtl: false, defaultRegion: 'us' },
  { code: 'he', native: 'עברית',    en: 'Hebrew',  rtl: true,  defaultRegion: 'il' },
  { code: 'es', native: 'Español',  en: 'Spanish', rtl: false, defaultRegion: 'eu' },
  { code: 'de', native: 'Deutsch',  en: 'German',  rtl: false, defaultRegion: 'eu' },
  { code: 'fr', native: 'Français', en: 'French',  rtl: false, defaultRegion: 'eu' },
  { code: 'ar', native: 'العربية',  en: 'Arabic',  rtl: true,  defaultRegion: 'global' },
]

export const REGIONS: RegionOption[] = [
  {
    code: 'il',
    label: { en: 'Israel', he: 'ישראל' },
    idSummary: {
      en: ['Teudat Zehut (ת.ז.)', 'Company ID (ח.פ. / ע.מ.)', 'Israeli Bank / Branch / Account', 'IL IBAN'],
      he: ['תעודת זהות (ת.ז.)', 'ח.פ. / עוסק מורשה', 'בנק / סניף / חשבון ישראלי', 'IBAN ישראלי'],
    },
    piiRules: [
      { id: 'ilTeudatZehut', name: { en: 'Israeli National ID (Teudat Zehut)', he: 'תעודת זהות ישראלית (ת.ז.)' }, kind: 'pattern', action: 'block', sample: 'ת.ז. 034829104' },
      { id: 'ilCompanyId',   name: { en: 'Israeli Company / Tax ID (ח.פ./ע.מ.)', he: 'מספר ח.פ. / עוסק מורשה' }, kind: 'pattern', action: 'warn', sample: 'ח.פ. 514829301' },
    ],
    paymentRules: [
      { id: 'ilBankAccount', name: { en: 'Israeli Bank & Branch Account', he: 'פרטי בנק / סניף / חשבון' }, kind: 'pattern', action: 'block', sample: 'בנק 12 סניף 640 חשבון 482910' },
    ],
    contractRules: [
      { id: 'ilCourtCase',   name: { en: 'Israeli Court Case Numbers', he: 'מספרי תיק בית משפט (ת״א / בג״ץ / סע״ש)' }, kind: 'pattern', action: 'warn', sample: 'ת״א 12345-01-25' },
    ],
  },
  {
    code: 'us',
    label: { en: 'United States', he: 'ארצות הברית' },
    idSummary: {
      en: ['SSN (NNN-NN-NNNN)', 'EIN & ITIN', 'US ABA Routing & Bank Account', "Driver's License & Passport"],
      he: ['מספר ביטוח לאומי (SSN)', 'EIN ו-ITIN', 'ABA Routing וחשבון בנק', 'רישיון נהיגה ודרכון'],
    },
    piiRules: [
      { id: 'ssn',  name: { en: 'US Social Security Number (SSN)', he: 'מספר ביטוח לאומי אמריקאי (SSN)' }, kind: 'pattern', action: 'block', sample: '123-45-6789' },
      { id: 'ein',  name: { en: 'US Employer / Tax ID (EIN / ITIN)', he: 'מזהה מס EIN / ITIN' }, kind: 'pattern', action: 'block', sample: '12-3456789' },
    ],
    paymentRules: [
      { id: 'routingNumber', name: { en: 'US Bank Routing Number (ABA)', he: 'מספר ניתוב בנק אמריקאי (ABA)' }, kind: 'pattern', action: 'block', sample: 'Routing: 021000021' },
    ],
    phiRules: [
      { id: 'medicareMbi', name: { en: 'Medicare MBI & DEA Numbers', he: 'מזהי Medicare MBI ו-DEA' }, kind: 'pattern', action: 'block', sample: '1EG4-TE5-MK73' },
    ],
  },
  {
    code: 'eu',
    label: { en: 'Europe (GDPR)', he: 'אירופה (GDPR)' },
    idSummary: {
      en: ['EU IBAN & SWIFT/BIC', 'EU VAT Numbers', 'Passport & DOB', 'GDPR Special Category Markers'],
      he: ['IBAN ו-SWIFT אירופאי', 'מספרי מע״מ (VAT)', 'דרכון ותאריך לידה', 'מונחי מידע רגיש GDPR'],
    },
    piiRules: [
      { id: 'euVat',       name: { en: 'EU VAT Registration Numbers', he: 'מספר מע״מ אירופאי (VAT)' }, kind: 'pattern', action: 'warn', sample: 'VAT: DE123456789' },
      { id: 'gdprSpecial', name: { en: 'GDPR Special Category Keywords', he: 'מונחי מידע רגיש GDPR' }, kind: 'keyword', action: 'warn', sample: 'DSAR, biometric data' },
    ],
  },
  {
    code: 'uk',
    label: { en: 'United Kingdom', he: 'בריטניה' },
    idSummary: {
      en: ['UK National Insurance (NINO)', 'UK Sort Code & Account', 'NHS Numbers', 'UK IBAN'],
      he: ['מספר ביטוח לאומי בריטי (NINO)', 'Sort Code וחשבון בנק', 'מספר NHS', 'IBAN בריטי'],
    },
    piiRules: [
      { id: 'ukNino', name: { en: 'UK National Insurance Number (NINO)', he: 'מספר ביטוח לאומי בריטי (NINO)' }, kind: 'pattern', action: 'block', sample: 'JX 12 34 56 C' },
    ],
    paymentRules: [
      { id: 'ukSortCode', name: { en: 'UK Bank Sort Code', he: 'קוד סניף בנק בריטי (Sort Code)' }, kind: 'pattern', action: 'block', sample: 'Sort code: 20-00-00' },
    ],
    phiRules: [
      { id: 'ukNhsNumber', name: { en: 'UK NHS Number', he: 'מספר NHS בריטי' }, kind: 'pattern', action: 'block', sample: 'NHS: 485 777 3456' },
    ],
  },
  {
    code: 'global',
    label: { en: 'Global / Multi-region', he: 'גלובלי / רב-אזורי' },
    idSummary: {
      en: ['Passport & DOB', 'International IBAN & SWIFT', 'Payment Cards & CVV', 'US SSN'],
      he: ['דרכון ותאריך לידה', 'IBAN ו-SWIFT בינלאומי', 'כרטיסי אשראי ו-CVV', 'SSN'],
    },
    piiRules: [
      { id: 'ssn', name: { en: 'US Social Security Number (SSN)', he: 'מספר ביטוח לאומי (SSN)' }, kind: 'pattern', action: 'block', sample: '123-45-6789' },
    ],
  },
]

export const TEAM_SIZES: { slug: OnboardingTeamSize; label: Bilingual; desc: Bilingual }[] = [
  { slug: 'solo',    label: { en: 'Just me', he: 'רק אני' },                    desc: { en: 'Personal browser protection', he: 'הגנה אישית בדפדפן שלי' } },
  { slug: 'small',   label: { en: 'Small team (2–25)', he: 'צוות קטן (2–25)' }, desc: { en: 'Shared policy across the team', he: 'מדיניות אחידה לכל הצוות' } },
  { slug: 'company', label: { en: 'Company (25+)', he: 'חברה (25+)' },          desc: { en: 'Org baseline + team rules', he: 'בסיס ארגוני + כללי מחלקות' } },
]

export const POSTURES: { id: OnboardingPosture; label: Bilingual; desc: Bilingual }[] = [
  { id: 'balanced', label: { en: 'Balanced (Recommended)', he: 'מאוזן (מומלץ)' },      desc: { en: 'Hard-block secrets, cards & IDs; warn on contextual keywords.', he: 'חסימה מלאה על סודות, כרטיסים ות.ז.; אזהרה על מילות מפתח והקשר.' } },
  { id: 'strict',   label: { en: 'Strict (Compliance)', he: 'מחמיר (ציות מלא)' },      desc: { en: 'Block both identifiers and sensitive keyword/document matches.', he: 'חסום גם מזהים מובנים וגם התאמות של מילות מפתח ומסמכים רגישים.' } },
  { id: 'gentle',   label: { en: 'Gentle (Warn-first)', he: 'עדין (אזהרה תחילה)' },    desc: { en: 'Warn before sending so your team adapts without disruption.', he: 'התרע לפני שליחה כדי שהצוות יתרגל בלי הפרעה לזרימת העבודה.' } },
]

export const DATA_PACKS: DataPackOption[] = [
  {
    id: 'dev_secrets',
    name: { en: 'API Keys, Cloud & Dev Secrets', he: 'מפתחות API, ענן וסודות פיתוח' },
    desc: { en: 'AWS/GCP/Azure, OpenAI/Anthropic, GitHub, Stripe, .env, DB URLs, private keys', he: 'מפתחות ענן ו-AI, קובצי .env, מחרוזות DB, טוקנים ומפתחות פרטיים' },
    defaultAction: 'block',
    rules: [
      { id: 'genericApiKey', name: { en: 'Generic API Keys & .env Secret Assignments', he: 'מפתחות API והגדרות סודות ב-.env' }, kind: 'pattern', action: 'block', sample: 'API_KEY=..., DB_PASSWORD=...' },
      { id: 'cloudKeys',     name: { en: 'Cloud & AI Keys (AWS, GCP, Azure, OpenAI, Anthropic)', he: 'מפתחות ענן ו-AI (AWS, GCP, OpenAI, Anthropic)' }, kind: 'pattern', action: 'block', sample: 'AKIA..., sk-proj-..., AIza...' },
      { id: 'vcsKeys',       name: { en: 'GitHub, GitLab, Slack, Stripe & SaaS Tokens', he: 'טוקנים של GitHub, GitLab, Slack, Stripe' }, kind: 'pattern', action: 'block', sample: 'ghp_..., xoxb-..., sk_live_...' },
      { id: 'dbAndPriv',     name: { en: 'Database URLs, JWTs & Private Keys (SSH/TLS/PGP)', he: 'מחרוזות DB, טוקני JWT ומפתחות פרטיים' }, kind: 'pattern', action: 'block', sample: 'postgres://..., BEGIN PRIVATE KEY' },
      { id: 'entropy',       name: { en: 'Unrecognized High-Entropy Secrets', he: 'מחרוזות אקראיות בעלות אנטרופיה גבוהה' }, kind: 'entropy', action: 'warn', sample: '24+ char random token' },
    ],
    alert: {
      en: 'API keys, cloud tokens, or private keys cannot be shared with AI tools.',
      he: 'זוהה מפתח API, טוקן ענן או מפתח פרטי. לא ניתן לשתף מידע זה בכלי AI.',
    },
  },
  {
    id: 'passwords',
    name: { en: 'Passwords & Portal Logins', he: 'סיסמאות ופרטי התחברות לפורטלים' },
    desc: { en: 'Account passwords, access codes, tax/bank/client portal credentials', he: 'סיסמאות, קודי גישה ופרטי התחברות לבנקים, רשות המסים ומערכות לקוחות' },
    defaultAction: 'block',
    rules: [
      { id: 'passwords',    name: { en: 'Labeled Passwords & Access Codes', he: 'סיסמאות וקודי גישה (סיסמה: / password:)' }, kind: 'pattern', action: 'block', sample: 'סיסמה: ..., password=...' },
      { id: 'portalLogins', name: { en: 'Portal Login Credentials Keywords', he: 'פרטי התחברות לפורטלים (שם משתמש + סיסמה)' }, kind: 'keyword', action: 'warn', sample: 'קוד משתמש, סיסמת כניסה' },
    ],
    alert: {
      en: 'Passwords and portal login credentials cannot be shared with AI tools.',
      he: 'זוהתה סיסמה או פרטי התחברות לפורטל. לא ניתן לשתף מידע זה בכלי AI.',
    },
  },
  {
    id: 'payments',
    name: { en: 'Payment Cards & Banking', he: 'כרטיסי אשראי ופרטי בנק' },
    desc: { en: 'Credit cards, CVV, expiry, IBAN, bank accounts, SWIFT & wire details', he: 'מספרי כרטיס אשראי, CVV, חשבונות בנק, IBAN והוראות העברה בנקאית' },
    defaultAction: 'block',
    rules: [
      { id: 'cardNumber',   name: { en: 'Credit / Debit Cards & CVV', he: 'מספרי כרטיס אשראי ו-CVV' }, kind: 'pattern', action: 'block', sample: '4532-xxxx-xxxx-1234, CVV: 482' },
      { id: 'ibanAndBank',  name: { en: 'IBAN & Bank Account Numbers', he: 'מספרי IBAN וחשבונות בנק' }, kind: 'pattern', action: 'block', sample: 'IL62 0108..., Account #: ...' },
      { id: 'wireKeywords', name: { en: 'SWIFT / Wire Transfer Instructions', he: 'קוד SWIFT והוראות העברה בנקאית' }, kind: 'keyword', action: 'warn', sample: 'העברה בנקאית, wire instructions' },
    ],
    alert: {
      en: 'Credit card numbers and bank account details cannot be pasted into AI tools.',
      he: 'זוהה מספר כרטיס אשראי או פרטי חשבון בנק. לא ניתן להדביק מידע זה בכלי AI.',
    },
  },
  {
    id: 'pii',
    name: { en: 'Personal & Client IDs (PII)', he: 'פרטים אישיים ומזהי לקוחות (ת.ז. / PII)' },
    desc: { en: 'Regional national IDs, passports, driver licenses, dates of birth', he: 'תעודת זהות לפי אזור, דרכון, רישיון נהיגה ותאריך לידה' },
    defaultAction: 'block',
    rules: [
      { id: 'passport',       name: { en: 'Passport & Driver License Numbers', he: 'מספרי דרכון ורישיון נהיגה' }, kind: 'pattern', action: 'block', sample: 'דרכון / Passport #' },
      { id: 'dateOfBirth',    name: { en: 'Dates of Birth (labeled)', he: 'תאריכי לידה (ת. לידה / DOB)' }, kind: 'pattern', action: 'block', sample: 'תאריך לידה: 14/03/1988' },
    ],
    alert: {
      en: 'Government ID numbers and personal identity details cannot be shared with AI tools.',
      he: 'זוהתה תעודת זהות או פרט מזהה אישי של לקוח. השליחה לכלי AI נחסמה.',
    },
  },
  {
    id: 'code_infra',
    name: { en: 'Proprietary Code & Internal Infra', he: 'קוד מקור ותשתיות פנימיות' },
    desc: { en: 'Internal IPs (10.x/192.168.x), .internal hosts, proprietary code markers', he: 'כתובות IP פנימיות, שמות שרתים ארגוניים וסימוני קוד קנייני' },
    defaultAction: 'warn',
    rules: [
      { id: 'internalIp',         name: { en: 'Internal IP Addresses & Hostnames', he: 'כתובות IP פנימיות ושרתי .internal' }, kind: 'pattern', action: 'warn', sample: '10.24.0.18, db.prod.internal' },
      { id: 'proprietaryMarkers', name: { en: 'Proprietary & Trade Secret Markers', he: 'סימוני קוד קנייני וסוד מסחרי' }, kind: 'keyword', action: 'warn', sample: 'PROPRIETARY, סוד מסחרי' },
    ],
    alert: {
      en: 'This prompt contains internal infrastructure or proprietary code markers.',
      he: 'הפרומפט מכיל כתובת תשתית פנימית או סימון של קוד קנייני. בדוק לפני שליחה.',
    },
  },
  {
    id: 'contracts',
    name: { en: 'Contracts, NDAs & Legal Docs', he: 'חוזים, הסכמי סודיות ומסמכים משפטיים' },
    desc: { en: 'Attorney-client privilege, sealed filings, NDAs, deals, pasted agreements', he: 'חיסיון עו״ד-לקוח, דלתיים סגורות, הסכמי סודיות, חוזים ומסמכים משפטיים' },
    defaultAction: 'warn',
    rules: [
      { id: 'privilege',          name: { en: 'Legal Privilege & Sealed Court Filings', he: 'חיסיון עו״ד-לקוח וצווי איסור פרסום' }, kind: 'keyword', action: 'block', sample: 'חיסיון עו״ד, filed under seal' },
      { id: 'contractKeywords',   name: { en: 'NDAs, Term Sheets & M&A Agreements', he: 'הסכמי סודיות, מזכרי הבנות וחוזים' }, kind: 'keyword', action: 'warn', sample: 'הסכם סודיות, term sheet' },
      { id: 'legalDocumentScore', name: { en: 'Pasted Long Legal Document Detector', he: 'זיהוי הדבקת מסמך משפטי ארוך' }, kind: 'score', action: 'warn', sample: '400+ words + formal clauses' },
    ],
    alert: {
      en: 'This looks like a confidential contract or privileged legal document.',
      he: 'הטקסט נראה כמו חוזה סודי או מסמך משפטי תחת חיסיון. בדוק לפני שליחה.',
    },
  },
  {
    id: 'phi',
    name: { en: 'Medical & Patient Records (PHI)', he: 'רשומות רפואיות ומידע על מטופלים' },
    desc: { en: 'Patient IDs, clinical note headers, ICD-10 diagnoses, Rx & claims', he: 'מזהי מטופל, סיכומי ביקור, אבחנות ICD-10, מרשמים וטופס 17' },
    defaultAction: 'block',
    rules: [
      { id: 'phiIds',          name: { en: 'Patient Names, MRNs & Prescription IDs', he: 'שם מטופל, תיק רפואי ומספר מרשם' }, kind: 'pattern', action: 'block', sample: 'MRN: 849201, שם מטופל' },
      { id: 'clinicalNotes',   name: { en: 'Clinical Note Headers & ICD-10 Codes', he: 'כותרות סיכום מחלה וקודי ICD-10' }, kind: 'pattern', action: 'block', sample: 'Chief Complaint:, אבחנה:, ICD-10' },
      { id: 'sensitiveHealth', name: { en: 'Mental Health, Genetic & HMO Billing (טופס 17)', he: 'מידע פסיכיאטרי, גנטי וטופס 17 / תביעות' }, kind: 'keyword', action: 'block', sample: 'פסיכותרפיה, טופס 17' },
    ],
    alert: {
      en: 'Protected patient health information (PHI) cannot be shared with AI tools.',
      he: 'זוהה מידע רפואי חסוי של מטופל. לא ניתן לשלוח מידע זה לכלי AI.',
    },
  },
  {
    id: 'finance_hr',
    name: { en: 'Tax, Payroll & Financials', he: 'שכר, משאבי אנוש ודוחות כספיים' },
    desc: { en: 'Tax forms (106/1040/W-2), pay stubs, salary tables, ledgers, MNPI', he: 'טופס 106/1301, תלושי שכר, טבלאות שכר, מאזן בוחן ומידע פנים' },
    defaultAction: 'warn',
    rules: [
      { id: 'taxDocs',           name: { en: 'Tax Filings, Statements & Ledgers', he: 'דוחות מס, טופס 106/1301 ומאזן בוחן' }, kind: 'keyword', action: 'warn', sample: 'טופס 106, שומת מס, Form 1040' },
      { id: 'payroll',           name: { en: 'Payroll & Salary Schedules', he: 'תלושי שכר וטבלאות שכר עובדים' }, kind: 'keyword', action: 'warn', sample: 'תלוש שכר, payroll register' },
      { id: 'materialNonPublic', name: { en: 'Unreleased Financials & MNPI', he: 'מידע פנים ודוחות לפני פרסום (MNPI)' }, kind: 'keyword', action: 'block', sample: 'מידע פנים, unreleased earnings' },
    ],
    alert: {
      en: 'This text may contain payroll, tax filings, or unreleased financial figures.',
      he: 'הטקסט עשוי להכיל תלוש שכר, טופס 106 או דוח כספי חסוי.',
    },
  },
  {
    id: 'business',
    name: { en: 'Client Lists, Pricing & Strategy', he: 'רשימות לקוחות, תמחור ואסטרטגיה' },
    desc: { en: 'Confidential markings, internal pricing, board decks, CRM exports', he: 'סימוני סודיות, מחירונים פנימיים, רשימות לקוחות ומצגות דירקטוריון' },
    defaultAction: 'warn',
    rules: [
      { id: 'classification', name: { en: 'Classification Labels (Confidential / Internal Only)', he: 'תוויות סיווג (סודי / לשימוש פנימי בלבד)' }, kind: 'keyword', action: 'warn', sample: 'סודי ביותר, INTERNAL USE ONLY' },
      { id: 'commercial',     name: { en: 'Pricing Sheets, Board Decks & Client Exports', he: 'מחירון פנימי, מצגת דירקטוריון וייצוא לקוחות' }, kind: 'keyword', action: 'warn', sample: 'מחירון פנימי, CRM export' },
    ],
    alert: {
      en: 'This content may contain confidential pricing, strategy, or client data.',
      he: 'התוכן עשוי להכיל מידע מסחרי סודי, תמחור או רשימת לקוחות.',
    },
  },
]

export const FIELDS: FieldOption[] = [
  {
    slug: 'software',
    label: { en: 'Software & Engineering', he: 'תוכנה, פיתוח והייטק' },
    desc:  { en: 'SaaS, backend, mobile, DevOps, AI/data', he: 'פיתוח, DevOps, ענן, מובייל ו-AI' },
    defaultPacks: ['dev_secrets', 'code_infra'],
    relevantPacks: ['dev_secrets', 'code_infra', 'pii', 'payments', 'contracts', 'business'],
    deepDive: {
      specialties: [
        { id: 'sw_cloud',   label: { en: 'Cloud, DevOps & Infra', he: 'ענן, DevOps ותשתיות' }, desc: { en: 'AWS/GCP/Azure, Terraform, K8s, .env, SSH keys', he: 'מפתחות ענן, קובצי .env, שרתים פנימיים ו-SSH' }, addPacks: ['dev_secrets', 'code_infra'] },
        { id: 'sw_backend', label: { en: 'Backend, APIs & Databases', he: 'Backend, APIs ומסדי נתונים' }, desc: { en: 'DB URLs, JWTs, webhooks, prod customer dumps', he: 'מחרוזות חיבור DB, טוקנים, Webhooks ולוגים' }, addPacks: ['dev_secrets', 'pii'] },
        { id: 'sw_ai',      label: { en: 'AI, ML & Data Science', he: 'AI, מדעי הנתונים ו-ML' }, desc: { en: 'OpenAI/Anthropic/HF keys, datasets, prompts', he: 'מפתחות OpenAI/Anthropic/HF ודאטה-סטים' }, addPacks: ['dev_secrets', 'pii', 'business'] },
        { id: 'sw_fintech', label: { en: 'Fintech / Payments / Regulated', he: 'פינטק, סליקה או תוכנה מפוקחת' }, desc: { en: 'Stripe live keys, PCI cards, banking & PII', he: 'מפתחות Stripe, כרטיסי אשראי (PCI) ומזהים' }, addPacks: ['dev_secrets', 'payments', 'pii'] },
        { id: 'sw_web',     label: { en: 'Web / Mobile / Product', he: 'Web, מובייל ופרונטאנד' }, desc: { en: 'GitHub/npm tokens, Firebase, SendGrid/Twilio', he: 'טוקנים של GitHub/npm, Firebase, SendGrid' }, addPacks: ['dev_secrets', 'code_infra'] },
      ],
      defaultSpecialties: ['sw_cloud', 'sw_backend'],
      extraQuestion: {
        prompt: { en: 'Do engineers ever paste real customer logs or production records when debugging?', he: 'האם מפתחים מדביקים לפעמים לוגים או נתוני לקוחות אמיתיים מפרודקשן לצורך דיבאג?' },
        options: [
          { id: 'yes_logs', label: { en: 'Yes — guard customer PII & IDs in logs too', he: 'כן — הגן גם על פרטי לקוחות ומזהים בלוגים' }, addPacks: ['pii'] },
          { id: 'no_logs',  label: { en: 'No — mostly code, configs & credentials', he: 'לא — בעיקר קוד, קונפיגורציות וסודות' }, addPacks: [] },
        ],
        defaultAnswer: 'yes_logs',
      },
    },
  },
  {
    slug: 'finance',
    label: { en: 'Finance, Accounting & Tax', he: 'חשבונאות, מסים ופיננסים' },
    desc:  { en: 'CPA firms, bookkeeping, CFO, payroll', he: 'רואי חשבון, הנהלת חשבונות, שכר ו-CFO' },
    defaultPacks: ['payments', 'pii', 'finance_hr', 'passwords'],
    relevantPacks: ['payments', 'pii', 'finance_hr', 'contracts', 'passwords', 'business'],
    deepDive: {
      specialties: [
        { id: 'fin_cpa',     label: { en: 'Client Tax & Bookkeeping (CPA)', he: 'ראיית חשבון ודוחות מס ללקוחות' }, desc: { en: 'Tax returns, Form 106/1301/1040, bank statements', he: 'טופס 106, דוח שנתי, שומת מס ודפי בנק של לקוחות' }, addPacks: ['pii', 'payments', 'finance_hr'] },
        { id: 'fin_payroll', label: { en: 'Payroll & Compensation', he: 'חשבות שכר ותלושים' }, desc: { en: 'Pay stubs, salary tables, employee bank accounts', he: 'תלושי שכר, טבלאות שכר ופרטי חשבון עובדים' }, addPacks: ['pii', 'payments', 'finance_hr'] },
        { id: 'fin_cfo',     label: { en: 'Corporate Finance, CFO & M&A', he: 'ניהול כספים, CFO ומיזוגים' }, desc: { en: 'Unreleased earnings / MNPI, board decks, cap tables', he: 'דוחות לפני פרסום, טבלת אחזקות ומצגות דירקטוריון' }, addPacks: ['finance_hr', 'contracts', 'business'] },
        {
          id: 'fin_crypto', label: { en: 'Payments, Wire & Crypto', he: 'סליקה, העברות בנקאיות וקריפטו' }, desc: { en: 'Wire/SWIFT instructions, wallet seed phrases', he: 'הוראות העברה, SWIFT, ארנקים וביטויי שחזור' }, addPacks: ['payments'],
          extraRulesByPack: {
            payments: [{ id: 'cryptoSecrets', name: { en: 'Crypto Wallets & Seed Phrases', he: 'כתובות קריפטו וביטויי שחזור (Seed Phrase)' }, kind: 'keyword', action: 'block', sample: 'seed phrase, 0x5290...' }],
          },
        },
      ],
      defaultSpecialties: ['fin_cpa', 'fin_payroll'],
      extraQuestion: {
        prompt: { en: 'Do you handle external clients’ files or only your own company?', he: 'האם אתם מטפלים בתיקי לקוחות חיצוניים או רק בכספי החברה שלכם?' },
        options: [
          { id: 'clients',  label: { en: 'External clients — strict client ID, banking & contracts', he: 'לקוחות חיצוניים — הגנה מלאה על מזהי לקוחות, בנק וחוזים' }, addPacks: ['pii', 'payments', 'contracts'] },
          { id: 'internal', label: { en: 'Internal company finance only', he: 'כספים פנימיים של החברה בלבד' }, addPacks: ['finance_hr'] },
        ],
        defaultAnswer: 'clients',
      },
    },
  },
  {
    slug: 'legal',
    label: { en: 'Legal & Compliance', he: 'משפטים, עו״ד ורגולציה' },
    desc:  { en: 'Law firms, in-house counsel, contracts', he: 'משרדי עו״ד, ייעוץ משפטי וחוזים' },
    defaultPacks: ['contracts', 'pii', 'passwords'],
    relevantPacks: ['contracts', 'pii', 'payments', 'finance_hr', 'passwords', 'business'],
    deepDive: {
      specialties: [
        { id: 'leg_lit',  label: { en: 'Litigation & Courts', he: 'ליטיגציה ובתי משפט' }, desc: { en: 'Sealed filings, case numbers, witness/client PII', he: 'כתבי טענות, מספרי תיקים, דלתיים סגורות וחיסיון' }, addPacks: ['contracts', 'pii'] },
        { id: 'leg_corp', label: { en: 'Corporate, M&A & Contracts', he: 'מסחרי, הייטק, M&A וחוזים' }, desc: { en: 'NDAs, term sheets, due diligence, deal terms', he: 'הסכמי סודיות, מזכרי הבנות, בדיקת נאותות וחוזים' }, addPacks: ['contracts', 'business'] },
        {
          id: 'leg_priv', label: { en: 'Employment & Privacy (GDPR / PPL)', he: 'דיני עבודה והגנת פרטיות' }, desc: { en: 'Employee disputes, hearings, terminations, PII', he: 'שימועים, סכסוכי עבודה, פרטיות ופרטי עובדים' }, addPacks: ['pii', 'finance_hr', 'contracts'],
          extraRulesByPack: {
            contracts: [{ id: 'hrDisciplinary', name: { en: 'Hearings, Terminations & Severance', he: 'פרוטוקול שימוע, מכתב פיטורים והסכם פרישה' }, kind: 'keyword', action: 'block', sample: 'פרוטוקול שימוע, termination agreement' }],
          },
        },
        { id: 'leg_ip',   label: { en: 'IP, Patents & Trade Secrets', he: 'קניין רוחני, פטנטים וסודות מסחריים' }, desc: { en: 'Invention disclosures, patent drafts, NDAs', he: 'טיוטות פטנט, סודות מסחריים והסכמי סודיות' }, addPacks: ['contracts', 'business'] },
      ],
      defaultSpecialties: ['leg_corp', 'leg_lit'],
      extraQuestion: {
        prompt: { en: 'Are lawyers allowed to paste contract clauses into AI?', he: 'האם מותר לעורכי הדין להדביק סעיפי חוזה ל-AI?' },
        options: [
          { id: 'warn_docs',  label: { en: 'Yes — warn on contracts, hard-block privilege & client IDs', he: 'כן — התרע על חוזים, חסום חיסיון ומזהי לקוחות' }, addPacks: [] },
          { id: 'block_docs', label: { en: 'No — block pasted legal documents & agreements', he: 'לא — חסום הדבקת חוזים ומסמכים משפטיים' }, addPacks: ['contracts'] },
        ],
        defaultAnswer: 'warn_docs',
      },
    },
  },
  {
    slug: 'healthcare',
    label: { en: 'Healthcare & Clinics', he: 'רפואה, קליניקות ובריאות' },
    desc:  { en: 'Doctors, clinics, therapy, labs, admin', he: 'רופאים, מטפלים, מעבדות וניהול מרפאות' },
    defaultPacks: ['phi', 'pii', 'passwords'],
    relevantPacks: ['phi', 'pii', 'payments', 'passwords', 'contracts'],
    deepDive: {
      specialties: [
        { id: 'hc_clin',  label: { en: 'Clinical / Doctors / Therapists', he: 'טיפול קליני, רופאים ופסיכותרפיה' }, desc: { en: 'Clinical notes, diagnoses, ICD-10, patient names', he: 'סיכומי ביקור, אבחנות, תיק רפואי ורשומות טיפול' }, addPacks: ['phi', 'pii'] },
        { id: 'hc_lab',   label: { en: 'Labs, Pharma & Clinical Research', he: 'מעבדות, פארמה ומחקר קליני' }, desc: { en: 'Lab results, genetic tests, study subjects', he: 'תוצאות מעבדה, בדיקות גנטיות ונתוני נבדקים' }, addPacks: ['phi', 'pii'] },
        { id: 'hc_admin', label: { en: 'Clinic Admin, Billing & Insurance', he: 'מזכירות רפואית, חיוב וביטוח' }, desc: { en: 'HMO / Form 17, insurance claims, patient cards', he: 'טופס 17, תביעות ביטוח, קופ״ח וכרטיסי אשראי' }, addPacks: ['phi', 'payments'] },
      ],
      defaultSpecialties: ['hc_clin'],
      extraQuestion: {
        prompt: { en: 'Do staff draft letters using patient names or visit summaries?', he: 'האם הצוות עשוי להדביק שמות מטופלים או סיכומי בדיקות לניסוח מכתבים?' },
        options: [
          { id: 'strict_phi', label: { en: 'Yes — hard-block patient identifiers & clinical headers', he: 'כן — חסום אוטומטית כל מזהה מטופל או כותרת סיכום' }, addPacks: ['phi', 'pii'] },
          { id: 'admin_phi',  label: { en: 'Mostly billing & scheduling — include payment guards', he: 'בעיקר אדמיניסטרציה וחיוב — הוסף הגנת תשלומים' }, addPacks: ['payments'] },
        ],
        defaultAnswer: 'strict_phi',
      },
    },
  },
  {
    slug: 'hr',
    label: { en: 'HR & Recruiting', he: 'משאבי אנוש וגיוס' },
    desc:  { en: 'People ops, talent, salaries, onboarding', he: 'גיוס, קורות חיים, שכר ורווחת עובדים' },
    defaultPacks: ['pii', 'finance_hr', 'contracts'],
    relevantPacks: ['pii', 'finance_hr', 'contracts', 'payments', 'passwords', 'business'],
    deepDive: {
      specialties: [
        { id: 'hr_rec',  label: { en: 'Recruiting & Candidate CVs', he: 'גיוס וקורות חיים של מועמדים' }, desc: { en: 'Candidate IDs, phones, interview notes, offers', he: 'קורות חיים, חוות דעת ראיונות והצעות עבודה' }, addPacks: ['pii'] },
        { id: 'hr_comp', label: { en: 'Salaries, Equity & Benefits', he: 'שכר, אופציות והטבות' }, desc: { en: 'Comp bands, bonus sheets, employee bank details', he: 'טבלאות שכר, בונוסים, אופציות ופרטי בנק' }, addPacks: ['finance_hr', 'payments'] },
        {
          id: 'hr_rel', label: { en: 'Employee Relations, Reviews & PIPs', he: 'חוות דעת, שימועים ופיטורים' }, desc: { en: 'Hearings, PIPs, medical leave, disciplinary files', he: 'פרוטוקולי שימוע, תוכניות שיפור ופיטורים' }, addPacks: ['pii', 'contracts'],
          extraRulesByPack: {
            contracts: [{ id: 'hrDisciplinary', name: { en: 'Hearings, PIPs & Termination Files', he: 'פרוטוקול שימוע, מכתב פיטורים ושיפור ביצועים' }, kind: 'keyword', action: 'block', sample: 'פרוטוקול שימוע, termination agreement' }],
          },
        },
      ],
      defaultSpecialties: ['hr_rec', 'hr_comp'],
      extraQuestion: {
        prompt: { en: 'Do recruiters use AI to summarize CVs?', he: 'האם מגייסות משתמשות ב-AI כדי לסכם קורות חיים?' },
        options: [
          { id: 'cv_warn',  label: { en: 'Yes — block IDs & salaries, warn on contextual HR terms', he: 'כן — חסום ת.ז. ושכר, והתרע על מסמכי HR' }, addPacks: [] },
          { id: 'cv_block', label: { en: 'Strict — keep candidate personal records out of AI', he: 'מחמיר — מנע העלאת פרטים מזהים של מועמדים' }, addPacks: ['pii'] },
        ],
        defaultAnswer: 'cv_warn',
      },
    },
  },
  {
    slug: 'sales',
    label: { en: 'Sales, Marketing & Agency', he: 'מכירות, שיווק וסוכנויות' },
    desc:  { en: 'CRM, proposals, pricing, client campaigns', he: 'CRM, הצעות מחיר, קמפיינים וניהול לקוחות' },
    defaultPacks: ['business', 'contracts'],
    relevantPacks: ['business', 'pii', 'contracts', 'payments', 'passwords', 'dev_secrets'],
    deepDive: {
      specialties: [
        { id: 'sal_crm', label: { en: 'B2B Sales, CRM & Pricing', he: 'מכירות B2B, CRM ותמחור' }, desc: { en: 'Customer lists, discount matrices, RFPs, renewals', he: 'רשימות לקוחות, מחירונים, הנחות והצעות מחיר' }, addPacks: ['business', 'pii'] },
        { id: 'sal_ag',  label: { en: 'Marketing / Creative Agency', he: 'סוכנות דיגיטל, שיווק או פרסום' }, desc: { en: 'Client ad-account API keys, unreleased launches', he: 'מפתחות חשבונות מודעות, השקות סודיות ולקוחות' }, addPacks: ['dev_secrets', 'business', 'contracts'] },
        { id: 'sal_an',  label: { en: 'Customer Analytics & Lists', he: 'אנליטיקה וייצוא רשימות לקוחות' }, desc: { en: 'Lead spreadsheets, revenue exports, PII', he: 'אקסלים של לידים ולקוחות, דוחות הכנסות' }, addPacks: ['pii', 'business'] },
      ],
      defaultSpecialties: ['sal_crm'],
      extraQuestion: {
        prompt: { en: 'Do you export customer or lead lists into spreadsheets?', he: 'האם הצוות עובד עם אקסלים של רשימות לקוחות ולידים?' },
        options: [
          { id: 'crm_yes', label: { en: 'Yes — protect customer PII & CRM exports', he: 'כן — הגן על פרטי לקוחות וייצוא מ-CRM' }, addPacks: ['pii', 'business'] },
          { id: 'crm_no',  label: { en: 'No — mostly copywriting & presentations', he: 'לא — בעיקר כתיבת תוכן ומצגות' }, addPacks: [] },
        ],
        defaultAnswer: 'crm_yes',
      },
    },
  },
  {
    slug: 'real_estate',
    label: { en: 'Real Estate & Insurance', he: 'נדל״ן, משכנתאות וביטוח' },
    desc:  { en: 'Brokers, underwriters, mortgages, claims', he: 'תיווך, ייעוץ משכנתאות, פוליסות ותביעות' },
    defaultPacks: ['pii', 'payments', 'contracts'],
    relevantPacks: ['pii', 'payments', 'contracts', 'finance_hr', 'phi', 'passwords'],
    deepDive: {
      specialties: [
        { id: 're_mort',  label: { en: 'Mortgages & Buyer Financials', he: 'משכנתאות ונתונים פיננסיים של רוכשים' }, desc: { en: 'Bank statements, pay stubs, credit checks, IDs', he: 'דפי בנק, תלושי שכר, דוח אשראי ות.ז.' }, addPacks: ['pii', 'payments', 'finance_hr'] },
        { id: 're_ins',   label: { en: 'Insurance Policies & Claims', he: 'פוליסות ביטוח ותביעות' }, desc: { en: 'Policy numbers, health declarations, claims', he: 'מספרי פוליסה, הצהרות בריאות ותביעות' }, addPacks: ['pii', 'phi', 'contracts'] },
        {
          id: 're_deals', label: { en: 'Purchase, Lease & Escrow', he: 'חוזי מכר, שכירות ונאמנות' }, desc: { en: 'Signed deals, wire/escrow details, land deeds', he: 'חוזי מכר, נסח טאבו ופרטי חשבון נאמנות' }, addPacks: ['contracts', 'payments'],
          extraRulesByPack: {
            contracts: [{ id: 'realEstateDeeds', name: { en: 'Deeds, Tabu & Escrow Instructions', he: 'נסח טאבו, חשבון נאמנות והסכם מכר' }, kind: 'keyword', action: 'warn', sample: 'נסח טאבו, escrow instructions' }],
          },
        },
      ],
      defaultSpecialties: ['re_mort', 're_deals'],
      extraQuestion: {
        prompt: { en: 'Do clients send you IDs, bank statements, or health forms?', he: 'האם לקוחות שולחים לכם צילומי ת.ז., דפי בנק או הצהרות בריאות?' },
        options: [
          { id: 're_yes', label: { en: 'Yes — block client IDs & banking automatically', he: 'כן — חסום אוטומטית מזהי לקוחות ופרטי בנק' }, addPacks: ['pii', 'payments'] },
          { id: 're_no',  label: { en: 'Mostly property marketing & listings', he: 'בעיקר שיווק נכסים ומודעות' }, addPacks: ['business'] },
        ],
        defaultAnswer: 're_yes',
      },
    },
  },
  {
    slug: 'security',
    label: { en: 'Cybersecurity & IT', he: 'סייבר, אבטחת מידע ו-IT' },
    desc:  { en: 'SOC, IAM, pentesting, IT helpdesk', he: 'SOC, בדיקות חדירה, תשתיות ו-Helpdesk' },
    defaultPacks: ['dev_secrets', 'code_infra', 'passwords'],
    relevantPacks: ['dev_secrets', 'code_infra', 'passwords', 'pii', 'contracts', 'business'],
    deepDive: {
      specialties: [
        {
          id: 'sec_soc', label: { en: 'SOC & Incident Response', he: 'SOC ותגובה לאירועי סייבר' }, desc: { en: 'Breach reports, logs, internal IPs, IOCs', he: 'דוחות אירוע, לוגים, כתובות IP פנימיות ודליפות' }, addPacks: ['code_infra', 'dev_secrets', 'pii'],
          extraRulesByPack: {
            code_infra: [{ id: 'secIncident', name: { en: 'Incident, Vulnerability & Pentest Markers', he: 'אירועי סייבר, חולשות ודוחות חדירה' }, kind: 'keyword', action: 'block', sample: 'pentest report, חולשה קריטית' }],
          },
        },
        { id: 'sec_iam', label: { en: 'IT Admin, IAM & Credentials', he: 'ניהול מערכות, הרשאות ו-IAM' }, desc: { en: 'Admin passwords, SSH/TLS keys, AD configs, tokens', he: 'סיסמאות אדמין, מפתחות SSH, תעודות והרשאות' }, addPacks: ['dev_secrets', 'passwords', 'code_infra'] },
        { id: 'sec_pen', label: { en: 'Pentesting & AppSec', he: 'בדיקות חדירה ו-AppSec' }, desc: { en: 'Client findings, PoC exploits, customer credentials', he: 'ממצאי מבדקי חדירה של לקוחות ופרטי גישה' }, addPacks: ['dev_secrets', 'code_infra', 'contracts'] },
      ],
      defaultSpecialties: ['sec_soc', 'sec_iam'],
      extraQuestion: {
        prompt: { en: 'Do analysts paste client logs or pentest findings into AI?', he: 'האם אנליסטים מדביקים לוגים או ממצאי מבדקי חדירה של לקוחות?' },
        options: [
          { id: 'sec_strict', label: { en: 'Yes — protect client PII, IPs & raw secrets', he: 'כן — הגן על פרטי לקוחות, כתובות IP וסודות' }, addPacks: ['dev_secrets', 'code_infra', 'pii'] },
          { id: 'sec_warn',   label: { en: 'Internal IT only — focus on credentials & infra', he: 'IT פנימי בלבד — התמקד בסיסמאות ותשתיות' }, addPacks: ['dev_secrets'] },
        ],
        defaultAnswer: 'sec_strict',
      },
    },
  },
  {
    slug: 'ecommerce',
    label: { en: 'E-Commerce & Operations', he: 'איקומרס, קמעונאות ותפעול' },
    desc:  { en: 'Online stores, support, suppliers, logistics', he: 'חנויות אונליין, שירות לקוחות, ספקים ולוגיסטיקה' },
    defaultPacks: ['payments', 'pii', 'business'],
    relevantPacks: ['payments', 'pii', 'business', 'finance_hr', 'dev_secrets', 'passwords', 'contracts'],
    deepDive: {
      specialties: [
        { id: 'ec_sup', label: { en: 'Customer Support & Orders', he: 'שירות לקוחות והזמנות' }, desc: { en: 'Buyer cards, addresses, refunds, PII', he: 'כרטיסי אשראי, כתובות לקוחות והחזרים' }, addPacks: ['payments', 'pii'] },
        { id: 'ec_ven', label: { en: 'Suppliers, Margins & Inventory', he: 'ספקים, עלויות רכש ורווחיות' }, desc: { en: 'Supplier pricing, wholesale costs, margins', he: 'מחירי ספקים, עלויות יבוא ושולי רווח' }, addPacks: ['business', 'finance_hr'] },
        { id: 'ec_tec', label: { en: 'Store Tech & Integrations', he: 'אינטגרציות חנות ו-API' }, desc: { en: 'Shopify, Stripe, ERP & webhook keys', he: 'מפתחות Shopify, Stripe, ERP ו-Webhooks' }, addPacks: ['dev_secrets'] },
      ],
      defaultSpecialties: ['ec_sup', 'ec_ven'],
      extraQuestion: {
        prompt: { en: 'Do you manage store API keys (Shopify, Stripe, ERP)?', he: 'האם הצוות מנהל גם מפתחות API (Shopify, סליקה, ERP)?' },
        options: [
          { id: 'ec_api_yes', label: { en: 'Yes — protect API keys & store tokens too', he: 'כן — הגן גם על מפתחות API וטוקנים' }, addPacks: ['dev_secrets'] },
          { id: 'ec_api_no',  label: { en: 'No — focus on customers, payments & suppliers', he: 'לא — התמקד בלקוחות, תשלומים וספקים' }, addPacks: [] },
        ],
        defaultAnswer: 'ec_api_yes',
      },
    },
  },
  {
    slug: 'executive',
    label: { en: 'Founder, Mgmt & Consulting', he: 'מנכ״ל, הנהלה וייעוץ' },
    desc:  { en: 'Multi-hat leadership, strategy, client advisory', he: 'הנהלה בכירה, אסטרטגיה וייעוץ עסקי' },
    defaultPacks: ['business', 'contracts', 'finance_hr', 'pii'],
    relevantPacks: ['business', 'finance_hr', 'contracts', 'pii', 'payments', 'passwords', 'dev_secrets'],
    deepDive: {
      specialties: [
        { id: 'ex_board', label: { en: 'Board, Investors & Strategy', he: 'דירקטוריון, משקיעים ואסטרטגיה' }, desc: { en: 'Board decks, runway, fundraising, cap table', he: 'מצגות משקיעים, גיוסי הון, תזרים וטבלת אחזקות' }, addPacks: ['business', 'finance_hr', 'contracts'] },
        { id: 'ex_cons',  label: { en: 'Client Advisory / Consulting', he: 'ייעוץ ללקוחות חיצוניים' }, desc: { en: 'Client NDAs, confidential audits & deliverables', he: 'הסכמי סודיות ודוחות רגישים של לקוחות' }, addPacks: ['contracts', 'business', 'pii'] },
        { id: 'ex_ops',   label: { en: 'General Operations & Hiring', he: 'תפעול שוטף, כספים וגיוס' }, desc: { en: 'Payroll, banking, employee contracts', he: 'שכר, בנקאות וחוזי העסקה' }, addPacks: ['finance_hr', 'payments', 'pii'] },
      ],
      defaultSpecialties: ['ex_board', 'ex_cons'],
      extraQuestion: {
        prompt: { en: 'Should Mykka also block raw API keys & company credit cards?', he: 'להוסיף גם רשת ביטחון למפתחות API וכרטיסי אשראי ארגוניים?' },
        options: [
          { id: 'ex_safe', label: { en: 'Yes — include dev keys & payment cards baseline', he: 'כן — כלול הגנה בסיסית על מפתחות וכרטיסי אשראי' }, addPacks: ['dev_secrets', 'payments'] },
          { id: 'ex_min',  label: { en: 'No — focus on strategy, finance & contracts', he: 'לא — התמקד באסטרטגיה, פיננסים וחוזים' }, addPacks: [] },
        ],
        defaultAnswer: 'ex_safe',
      },
    },
  },
  {
    slug: 'education',
    label: { en: 'Education & Research', he: 'חינוך, אקדמיה ומחקר' },
    desc:  { en: 'Schools, universities, R&D labs, grants', he: 'מוסדות לימוד, מחקר אקדמי ומעבדות מו״פ' },
    defaultPacks: ['pii', 'business'],
    relevantPacks: ['pii', 'business', 'phi', 'code_infra', 'contracts', 'passwords'],
    deepDive: {
      specialties: [
        {
          id: 'ed_stu', label: { en: 'Student Records & Assessments', he: 'נתוני תלמידים, ציונים ואבחונים' }, desc: { en: 'Student IDs, grades, counseling / FERPA', he: 'ת.ז. של תלמידים, ציונים ואבחונים דידקטיים' }, addPacks: ['pii'],
          extraRulesByPack: {
            pii: [{ id: 'studentPrivacy', name: { en: 'Student Grades & Diagnostic Assessments', he: 'אבחון דידקטי, גיליון ציונים ותיק תלמיד' }, kind: 'keyword', action: 'block', sample: 'אבחון דידקטי, student record' }],
          },
        },
        {
          id: 'ed_rnd', label: { en: 'Unpublished Research & Patents', he: 'מחקר לפני פרסום ופטנטים' }, desc: { en: 'Pre-publication papers, grants, formulas', he: 'מאמרים לפני פרסום, פטנטים והגשות מענקים' }, addPacks: ['business', 'code_infra'],
          extraRulesByPack: {
            business: [{ id: 'prepubResearch', name: { en: 'Pre-Publication Papers & Patent Drafts', he: 'מחקר לפני פרסום וטיוטות פטנט' }, kind: 'keyword', action: 'warn', sample: 'טיוטת פטנט, unpublished' }],
          },
        },
      ],
      defaultSpecialties: ['ed_stu', 'ed_rnd'],
      extraQuestion: {
        prompt: { en: 'Does research involve human-subject or medical data?', he: 'האם המחקר כולל נתוני נבדקים אנושיים או מידע רפואי?' },
        options: [
          { id: 'ed_hum_yes', label: { en: 'Yes — add PHI & strict personal ID blocks', he: 'כן — הוסף חסימה למזהים אישיים ומידע רפואי' }, addPacks: ['phi', 'pii'] },
          { id: 'ed_hum_no',  label: { en: 'No — mostly academic text, code & grants', he: 'לא — בעיקר טקסטים, קוד ומענקים' }, addPacks: [] },
        ],
        defaultAnswer: 'ed_hum_no',
      },
    },
  },
  {
    slug: 'other',
    label: { en: 'Other Industry', he: 'תחום אחר' },
    desc:  { en: 'Tell us what you do — we build a custom policy', he: 'ספרו לנו מה אתם עושים ונבנה מדיניות מותאמת' },
    defaultPacks: ['payments', 'pii', 'business', 'passwords'],
    relevantPacks: ['pii', 'payments', 'business', 'contracts', 'passwords', 'finance_hr', 'dev_secrets'],
    deepDive: {
      specialties: [
        { id: 'oth_cust', label: { en: 'We store customer personal details', he: 'אנחנו שומרים פרטים אישיים של לקוחות' }, desc: { en: 'IDs, addresses, phones, private records', he: 'ת.ז., טלפונים, כתובות ותיקי לקוחות' }, addPacks: ['pii'] },
        { id: 'oth_pay',  label: { en: 'We process payments or invoices', he: 'אנחנו מטפלים בתשלומים או חשבוניות' }, desc: { en: 'Credit cards, bank accounts, IBANs', he: 'כרטיסי אשראי, חשבונות בנק והעברות' }, addPacks: ['payments', 'finance_hr'] },
        { id: 'oth_tech', label: { en: 'We manage API keys, systems or logins', he: 'יש לנו מערכות, סיסמאות או מפתחות API' }, desc: { en: 'Passwords, access tokens, portals', he: 'סיסמאות, טוקנים ופורטלים פנימיים' }, addPacks: ['passwords', 'dev_secrets'] },
        { id: 'oth_ip',   label: { en: 'We have confidential contracts or pricing', he: 'יש לנו חוזים, הצעות מחיר או סודות מסחריים' }, desc: { en: 'NDAs, pricing sheets, supplier lists', he: 'הסכמי סודיות, תמחור וספקים' }, addPacks: ['contracts', 'business'] },
      ],
      defaultSpecialties: ['oth_cust', 'oth_pay', 'oth_ip'],
      extraQuestion: {
        prompt: { en: 'Expand your business description into tailored keywords automatically?', he: 'להשתמש ב-AI שלנו פעם אחת כדי לייצר מילות מפתח ייעודיות לתחום שלך?' },
        options: [
          { id: 'ai_yes', label: { en: 'Yes (Recommended) — generate industry keywords in my language', he: 'כן (מומלץ) — ייצר מילות מפתח ייעודיות לתחום שלי בשפה שבחרתי' }, addPacks: [] },
          { id: 'ai_no',  label: { en: 'No — use curated protection packs only', he: 'לא — השתמש רק בחבילות ההגנה המובנות' }, addPacks: [] },
        ],
        defaultAnswer: 'ai_yes',
      },
    },
  },
]

export interface WizardState {
  language: string
  alsoEnglish: boolean
  region: OnboardingRegion
  teamSize: OnboardingTeamSize
  field: OnboardingFieldSlug
  otherDescription: string
  specialties: string[]
  extraAnswer: string
  selectedPacks: OnboardingPackId[]
  posture: OnboardingPosture
  customTerms: string[]
  customNote: string
  disabledSubjects: string[]
  subjectActionOverrides: Record<string, 'warn' | 'block'>
}

export interface PreviewSubject {
  id: string
  name: string
  tag: string
  action: 'warn' | 'block'
  disabled: boolean
  rules: { id: string; name: string; kind: PreviewRule['kind']; action: 'warn' | 'block'; sample: string }[]
  alert: string
}

export function uiLang(language: string): 'en' | 'he' {
  return language.toLowerCase().startsWith('he') ? 'he' : 'en'
}

export function isRtlLanguage(language: string): boolean {
  const l = language.toLowerCase()
  return l.startsWith('he') || l.startsWith('ar')
}

export function getFieldOption(slug: OnboardingFieldSlug): FieldOption {
  return FIELDS.find(f => f.slug === slug) ?? FIELDS[0]!
}

export function getRegionOption(code: OnboardingRegion): RegionOption {
  return REGIONS.find(r => r.code === code) ?? REGIONS[0]!
}

export function getLanguageOption(code: string): LanguageOption {
  return LANGUAGES.find(l => l.code === code) ?? LANGUAGES[0]!
}

export function computePacksForField(
  fieldSlug: OnboardingFieldSlug,
  specialties: string[],
  extraAnswer: string,
): OnboardingPackId[] {
  const field = getFieldOption(fieldSlug)
  const set = new Set<OnboardingPackId>(field.defaultPacks)
  for (const sp of field.deepDive.specialties) {
    if (specialties.includes(sp.id)) {
      for (const p of sp.addPacks) set.add(p)
    }
  }
  const opt = field.deepDive.extraQuestion.options.find(o => o.id === extraAnswer)
  if (opt) {
    for (const p of opt.addPacks) set.add(p)
  }
  return Array.from(set)
}

export function createInitialWizardState(defaultLang?: string): WizardState {
  const browserLang = defaultLang ?? (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('he') ? 'he' : 'en')
  const langObj = getLanguageOption(browserLang)
  const field = FIELDS[0]! // software
  const specialties = [...field.deepDive.defaultSpecialties]
  const extraAnswer = field.deepDive.extraQuestion.defaultAnswer
  return {
    language: langObj.code,
    alsoEnglish: true,
    region: langObj.defaultRegion,
    teamSize: 'small',
    field: field.slug,
    otherDescription: '',
    specialties,
    extraAnswer,
    selectedPacks: computePacksForField(field.slug, specialties, extraAnswer),
    posture: 'balanced',
    customTerms: [],
    customNote: '',
    disabledSubjects: [],
    subjectActionOverrides: {},
  }
}

export function buildLivePreview(state: WizardState): PreviewSubject[] {
  const lang = uiLang(state.language)
  const langObj = getLanguageOption(state.language)
  const region = getRegionOption(state.region)
  const field = getFieldOption(state.field)
  const disabledSet = new Set(state.disabledSubjects)
  const selectedSet = new Set(state.selectedPacks)
  const specSet = new Set(state.specialties)

  const resolveAction = (subId: string, ruleDefault: 'warn' | 'block'): 'warn' | 'block' => {
    const ov = state.subjectActionOverrides[subId]
    if (ov) return ov
    if (state.posture === 'strict') return 'block'
    if (state.posture === 'gentle') return 'warn'
    return ruleDefault
  }

  const subjects: PreviewSubject[] = []

  for (const pack of DATA_PACKS) {
    if (!selectedSet.has(pack.id)) continue

    const rawRules: PreviewRule[] = []
    if (pack.id === 'pii' && region.piiRules) rawRules.push(...region.piiRules)
    if (pack.id === 'payments' && region.paymentRules) rawRules.push(...region.paymentRules)
    if (pack.id === 'contracts' && region.contractRules) rawRules.push(...region.contractRules)
    if (pack.id === 'phi' && region.phiRules) rawRules.push(...region.phiRules)

    rawRules.push(...pack.rules)

    // Merge deep-dive specialty sub-rules cleanly into the owning pack (zero duplicate subjects!)
    for (const sp of field.deepDive.specialties) {
      if (!specSet.has(sp.id)) continue
      const extras = sp.extraRulesByPack?.[pack.id]
      if (extras) rawRules.push(...extras)
    }

    const seen = new Set<string>()
    const deduped = rawRules.filter(r => {
      if (seen.has(r.id)) return false
      seen.add(r.id)
      return true
    })

    const mapped = deduped.map(r => {
      let baseAction = r.action
      if (pack.id === 'finance_hr' && r.id === 'payroll' && (specSet.has('fin_payroll') || specSet.has('hr_comp'))) {
        baseAction = 'block'
      }
      if (pack.id === 'contracts' && state.extraAnswer === 'block_docs') {
        baseAction = 'block'
      }
      return {
        id: r.id,
        name: r.name[lang],
        kind: r.kind,
        action: resolveAction(pack.id, baseAction),
        sample: r.sample,
      }
    })

    const hasBlock = mapped.some(r => r.action === 'block')
    const tag = pack.id === 'pii'
      ? `${region.label[lang]} · ${langObj.native}${state.language !== 'en' && state.alsoEnglish ? ' + EN' : ''}`
      : `${langObj.native}${state.language !== 'en' && state.alsoEnglish ? ' + EN' : ''}`

    subjects.push({
      id: pack.id,
      name: pack.name[lang],
      tag,
      action: state.subjectActionOverrides[pack.id] ?? (hasBlock ? 'block' : 'warn'),
      disabled: disabledSet.has(pack.id),
      rules: mapped,
      alert: pack.alert[lang],
    })
  }

  const hasCustom =
    state.customTerms.length > 0 ||
    state.customNote.trim().length > 0 ||
    (state.field === 'other' && state.otherDescription.trim().length > 0)

  if (hasCustom) {
    const customRules: PreviewSubject['rules'] = []
    if (state.customTerms.length > 0) {
      customRules.push({
        id: 'customTerms',
        name: lang === 'he'
          ? `שמות מוגנים של הארגון (${state.customTerms.length})`
          : `Protected organization names (${state.customTerms.length})`,
        kind: 'keyword',
        action: resolveAction('custom', 'block'),
        sample: state.customTerms.slice(0, 3).join(', '),
      })
    }
    if (state.customNote.trim()) {
      customRules.push({
        id: 'llm_custom_note',
        name: lang === 'he' ? 'מילות מפתח מותאמות מהתיאור שלך (AI)' : 'Custom topic keywords (AI-expanded)',
        kind: 'keyword',
        action: resolveAction('custom', 'warn'),
        sample: state.customNote.trim().slice(0, 48),
      })
    }
    if (state.field === 'other' && state.otherDescription.trim()) {
      customRules.push({
        id: 'llm_other_field',
        name: lang === 'he' ? 'מילות מפתח ייעודיות לתחום שלך (AI)' : 'Industry-specific keywords (AI-expanded)',
        kind: 'keyword',
        action: resolveAction('custom', 'warn'),
        sample: state.otherDescription.trim().slice(0, 48),
      })
    }

    const hasBlock = customRules.some(r => r.action === 'block')
    subjects.push({
      id: 'custom',
      name: lang === 'he' ? 'כללים מותאמים לארגון שלך' : 'Organization & Custom Guardrails',
      tag: lang === 'he' ? 'התאמה אישית' : 'Custom',
      action: state.subjectActionOverrides.custom ?? (hasBlock ? 'block' : 'warn'),
      disabled: disabledSet.has('custom'),
      rules: customRules,
      alert: lang === 'he'
        ? 'הפרומפט מכיל שם או נושא שהוגדר כמוגן בארגון שלך.'
        : 'This prompt mentions a protected company, client, or project term.',
    })
  }

  return subjects
}

export const COPY = {
  en: {
    pageTitle: 'Set up your DLP policy',
    pageSub: 'Answer a few quick questions to build a tailored policy in your language',
    stepOf: (i: number, n: number) => `Step ${i} / ${n}`,
    estTime: '~1 min setup',
    skip: 'Skip for now',
    back: '← Back',
    next: 'Continue →',
    toReview: 'Review my policy →',
    activate: (n: number) => `Activate policy (${n} rules) →`,
    activating: 'Building & publishing policy…',
    steps: ['Language', 'Field & Team', 'Deep-Dive', 'Data & Strictness', 'Your Org', 'Review'],
    // Step 0
    s0Title: 'What language & region do you work in?',
    s0Sub: 'Alert messages, keywords, and local ID formats (like SSN, ת.ז., or IBAN) adapt immediately.',
    s0LangLabel: 'Primary language',
    s0AlsoEnTitle: 'Also detect English business & technical terms (Recommended)',
    s0AlsoEnSub: 'Ideal for teams mixing their native language with English terms like NDA, API keys, or code.',
    s0RegionLabel: 'Country / regulatory region',
    s0RegionalIds: 'Local detectors included:',
    // Step 1
    s1Title: 'What field do you work in?',
    s1Sub: 'Pick your closest industry — next we’ll ask a quick follow-up tailored specifically to your work.',
    s1TeamLabel: 'Who is this policy for?',
    s1FieldLabel: 'Industry / Field',
    s1OtherLabel: 'Describe what your business does (1 sentence)',
    s1OtherPh: 'e.g. Architecture studio handling municipal blueprints and client budgets',
    // Step 2
    s2Title: (field: string) => `Deep-dive: ${field}`,
    s2Sub: 'Select everything your team works with — each choice sharpens the generated rules.',
    s2MultiLabel: 'What kind of work do you do here? (Pick all that apply)',
    // Step 3
    s3Title: 'Fine-tune strictness & protection categories',
    s3Sub: 'Pre-selected from your answers. Adjust strictness or toggle categories relevant to your field.',
    s3PostureLabel: 'When Mykka detects sensitive data, how strict should it be?',
    s3PacksLabel: (field: string) => `Recommended categories for ${field}`,
    s3MorePacks: (n: number) => `+ Show ${n} other categories (code, medical, etc.)`,
    s3HideMore: '− Hide other categories',
    // Step 4
    s4Title: 'Make it specific to your organization',
    s4Badge: 'Optional',
    s4Sub: 'Add internal project names, VIP clients, or write in plain language what should never be pasted into AI.',
    s4TermsLabel: 'Protected company, client, or project names',
    s4TermPh: 'e.g. Project Apollo, VIP Client, InternalCodename…',
    s4Add: '+ Add',
    s4NoteLabel: 'Anything else specific you want blocked or warned on?',
    s4NotePh: 'e.g. Never share enterprise pricing tables, employee salary reviews, or customer SQL exports…',
    s4NoteHint: 'Optional — uses server-side AI once during setup to expand this into clean keyword rules in your language.',
    // Step 5
    s5Title: 'Review your tailored policy',
    s5Sub: 'Turn off any subject or flip Block ⇄ Warn before activating. Everything stays editable anytime in Policies.',
    s5EmptyWarn: 'Select at least one category (or use Skip) to continue.',
    // Skip panel
    skipTitle: 'Skip full setup?',
    skipBody: 'Signed-in users only run their organization’s policy. Start with a lightweight safety net (API keys, passwords & credit cards) or leave it empty for now.',
    skipSafetyNet: 'Start with Basic Safety Net (Recommended)',
    skipEmpty: 'Skip with empty policy',
    skipCancel: 'Keep editing',
    // Right pane
    rpTitle: 'Live generated policy',
    rpSub: 'Click any subject to inspect its rules',
    alertHdr: 'Extension alert preview',
    blockLabel: 'block',
    warnLabel: 'warn',
    rulesWord: 'rules',
    editPrompt: 'Edit prompt',
    sendAnyway: 'Send anyway',
    tryAgain: 'Try again',
  },
  he: {
    pageTitle: 'הגדרת מדיניות הגנת מידע (DLP)',
    pageSub: 'ענו על כמה שאלות קצרות ונבנה עבורכם מדיניות מותאמת בשפה שלכם',
    stepOf: (i: number, n: number) => `שלב ${i} מתוך ${n}`,
    estTime: 'כדקה להגדרה',
    skip: 'דלג בינתיים',
    back: 'חזור →',
    next: '← המשך',
    toReview: '← סקירת המדיניות שלי',
    activate: (n: number) => `← הפעל מדיניות (${n} כללים)`,
    activating: 'בונה ומפרסם את המדיניות…',
    steps: ['שפה ואזור', 'תחום וצוות', 'התמחות', 'נתונים ואכיפה', 'הארגון שלך', 'אישור'],
    // Step 0
    s0Title: 'באיזו שפה ואזור אתם עובדים?',
    s0Sub: 'הודעות החסימה, מילות המפתח ופורמטי הזיהוי המקומיים (כמו ת.ז., חשבון בנק או IBAN) מותאמים מיידית.',
    s0LangLabel: 'שפה ראשית',
    s0AlsoEnTitle: 'זהה גם מונחים מקצועיים באנגלית (מומלץ)',
    s0AlsoEnSub: 'רוב הצוותים משלבים עברית ואנגלית בפרומפטים (כמו NDA, מפתחות API או קוד).',
    s0RegionLabel: 'מדינה / רגולציה',
    s0RegionalIds: 'גלאים מקומיים שנכללים:',
    // Step 1
    s1Title: 'באיזה תחום אתם עוסקים?',
    s1Sub: 'בחרו את התחום הקרוב ביותר — בשלב הבא נשאל שאלת העמקה ממוקדת כדי לדייק את הכללים.',
    s1TeamLabel: 'למי מיועדת המדיניות?',
    s1FieldLabel: 'תחום / תעשייה',
    s1OtherLabel: 'תארו במשפט אחד מה הארגון שלכם עושה',
    s1OtherPh: 'למשל: משרד אדריכלות שמטפל בתוכניות בנייה, הצעות מחיר וחוזי קבלנים',
    // Step 2
    s2Title: (field: string) => `בואו נדייק: ${field}`,
    s2Sub: 'סמנו את כל תחומי העבודה הרלוונטיים — כל בחירה מחדדת את הכללים שייווצרו.',
    s2MultiLabel: 'במה בדיוק אתם מתעסקים ביום-יום? (ניתן לבחור כמה)',
    // Step 3
    s3Title: 'רמת אכיפה וקטגוריות הגנה',
    s3Sub: 'כבר סימנו עבורכם את מה שמתאים לפי התשובות. אפשר לשנות רמת קשיחות או להוסיף/להסיר קטגוריות.',
    s3PostureLabel: 'כשמתגלה מידע רגיש, כמה מחמירה תהיה המדיניות?',
    s3PacksLabel: (field: string) => `קטגוריות הגנה מותאמות ל-${field}`,
    s3MorePacks: (n: number) => `+ הצג עוד ${n} קטגוריות מתחומים אחרים (קוד, רפואה וכו׳)`,
    s3HideMore: '− הסתר קטגוריות מתחומים אחרים',
    // Step 4
    s4Title: 'התאמה אישית לארגון שלכם',
    s4Badge: 'אופציונלי',
    s4Sub: 'הוסיפו שמות פרויקטים פנימיים, לקוחות VIP, או כתבו בשפה חופשית מה אסור להדביק לכלי AI.',
    s4TermsLabel: 'שמות מוגנים (חברה, לקוחות, שמות קוד של פרויקטים)',
    s4TermPh: 'למשל: פרויקט אופק, שם לקוח אסטרטגי…',
    s4Add: '+ הוסף',
    s4NoteLabel: 'עוד משהו שחשוב במיוחד לחסום או להתריע עליו?',
    s4NotePh: 'למשל: אל תאפשר לשתף תלושי שכר של לקוחות, מחירונים פנימיים או קוד ממערכת הסליקה…',
    s4NoteHint: 'אופציונלי — משתמש ב-AI צד-שרת פעם אחת בזמן ההגדרה כדי לייצר מילות מפתח נקיות בעברית.',
    // Step 5
    s5Title: 'המדיניות המותאמת שלכם מוכנה',
    s5Sub: 'אפשר לכבות נושא או להפוך חסימה ⇄ אזהרה לפני הפעלה. הכל נשאר ניתן לעריכה במסך המדיניות.',
    s5EmptyWarn: 'בחרו לפחות קטגוריה אחת (או דלגו) כדי להמשיך.',
    // Skip panel
    skipTitle: 'לדלג על ההגדרה המלאה?',
    skipBody: 'משתמשים מחוברים מריצים רק את מדיניות הארגון שלהם. מומלץ להתחיל עם רשת ביטחון בסיסית (מפתחות API, סיסמאות וכרטיסי אשראי) או לדלג עם מדיניות ריקה.',
    skipSafetyNet: 'התחל עם רשת ביטחון בסיסית (מומלץ)',
    skipEmpty: 'דלג עם מדיניות ריקה',
    skipCancel: 'חזרה להגדרה',
    // Right pane
    rpTitle: 'מדיניות שנבנית בזמן אמת',
    rpSub: 'לחצו על נושא כדי לראות את הכללים בפנים',
    alertHdr: 'תצוגה מקדימה של התראת התוסף',
    blockLabel: 'חסימה',
    warnLabel: 'אזהרה',
    rulesWord: 'כללים',
    editPrompt: 'ערוך הודעה',
    sendAnyway: 'שלח בכל זאת',
    tryAgain: 'נסה שוב',
  },
} as const
