// Modular onboarding policy composer (master branch — deterministic extension rules).
//
// Design:
// - 9 atomic Data Packs (single source of truth, zero duplicate regexes across subjects).
// - 5 Regional ID Packs (il, us, eu, uk, global) injected into PII / Payments / Contracts.
// - 12 Fields + field-specific Deep-Dive specialties that refine sub-rules inside packs.
// - Full deterministic EN + HE localization (with optional bilingual English keywords).
// - Other languages (es, de, fr, ar, ...) compose cleanly in EN and are localized by
//   llm-enrich.ts when an LLM provider is configured, falling back safely to EN.

import { templateRules, type TemplateSeedRule } from '../db/seeds/profession_templates.js'

export type OnboardingLanguage = 'en' | 'he' | 'es' | 'de' | 'fr' | 'ar'
export type OnboardingRegion   = 'il' | 'us' | 'eu' | 'uk' | 'global'
export type OnboardingTeamSize = 'solo' | 'small' | 'company'
export type OnboardingPosture  = 'balanced' | 'strict' | 'gentle'

export type OnboardingFieldSlug =
  | 'software'
  | 'finance'
  | 'legal'
  | 'healthcare'
  | 'hr'
  | 'sales'
  | 'real_estate'
  | 'security'
  | 'ecommerce'
  | 'executive'
  | 'education'
  | 'other'

export type OnboardingPackId =
  | 'dev_secrets'
  | 'passwords'
  | 'payments'
  | 'pii'
  | 'code_infra'
  | 'contracts'
  | 'phi'
  | 'finance_hr'
  | 'business'

export interface GuidedOnboardingInput {
  language: string
  alsoEnglish?: boolean
  region: OnboardingRegion
  teamSize: OnboardingTeamSize
  field: OnboardingFieldSlug
  otherDescription?: string
  specialties: string[]
  extraAnswer?: string
  selectedPacks: OnboardingPackId[]
  posture: OnboardingPosture
  customTerms?: string[]
  customNote?: string
  disabledSubjects?: string[]
  subjectActionOverrides?: Record<string, 'warn' | 'block'>
}

export interface ComposedRule {
  id: string
  kind: 'keyword' | 'pattern' | 'entropy' | 'score'
  keywords?: string[]
  pattern?: string
  action: 'warn' | 'block'
  message: string
  reportLevel: 'none' | 'minimal' | 'medium' | 'rich'
}

export interface ComposedSubject {
  id: string
  name: string
  description: string
  rules: ComposedRule[]
}

export const VALID_FIELDS = new Set<OnboardingFieldSlug>([
  'software', 'finance', 'legal', 'healthcare', 'hr', 'sales',
  'real_estate', 'security', 'ecommerce', 'executive', 'education', 'other',
])

export const VALID_PACKS = new Set<OnboardingPackId>([
  'dev_secrets', 'passwords', 'payments', 'pii', 'code_infra',
  'contracts', 'phi', 'finance_hr', 'business',
])

export const VALID_REGIONS = new Set<OnboardingRegion>(['il', 'us', 'eu', 'uk', 'global'])
export const VALID_POSTURES = new Set<OnboardingPosture>(['balanced', 'strict', 'gentle'])
export const VALID_TEAM_SIZES = new Set<OnboardingTeamSize>(['solo', 'small', 'company'])

type LangKey = 'en' | 'he'
interface BilingualText {
  en: string
  he: string
}

function pickLang(language: string): LangKey {
  return language.toLowerCase().startsWith('he') ? 'he' : 'en'
}

function loc(text: BilingualText, lang: LangKey): string {
  return text[lang]
}

function reportLevelFor(action: 'warn' | 'block'): 'minimal' | 'rich' {
  return action === 'block' ? 'rich' : 'minimal'
}

function applyPosture(
  baseAction: 'warn' | 'block',
  posture: OnboardingPosture,
  subjectOverride?: 'warn' | 'block',
): 'warn' | 'block' {
  if (subjectOverride) return subjectOverride
  if (posture === 'strict') return 'block'
  if (posture === 'gentle') return 'warn'
  return baseAction
}

// ── Regional & multilingual deterministic patterns ───────────────────────────
// All patterns compile with flags "gi" and are tested for ReDoS safety in catalog.test.ts.
export const regionalPatterns = {
  // Israel
  ilTeudatZehut: String.raw`(?:ת\.?ז\.?|ת״ז|ת"ז|תעודת\s+זהות|teudat\s+zehut|israeli\s+id)\s*(?:מספר|מס׳|מס'|no\.?|#)?\s*[:#=-]?\s*\d{8,9}(?!\d)`,
  ilBankAccount: String.raw`(?:בנק\s+\d{1,3}[^\n]{0,20}סניף\s+\d{2,4}[^\n]{0,25}(?:חשבון|מס׳\s*חשבון)\s*[:#=-]?\s*\d{4,12}|סניף\s*[:#=-]?\s*\d{2,4}\s*[,\/-]?\s*(?:מספר\s+)?חשבון\s*[:#=-]?\s*\d{5,12})`,
  ilCompanyId:   String.raw`(?:ח\.?פ\.?|ח״פ|ח"פ|ע\.?מ\.?|ע״מ|ע"מ|עוסק\s+מורשה)\s*[:#=-]?\s*\d{8,9}(?!\d)`,
  ilCourtCase:   String.raw`(?:ת״א|ת"א|ת״פ|ת"פ|ת״צ|ת"צ|ע״א|ע"א|בג״ץ|בג"ץ|סע״ש|סע"ש)\s*\d{3,6}-\d{2}-\d{2}`,
  hePassword:    String.raw`(?:סיסמה|סיסמא|קוד\s+גישה|קוד\s+כניסה)\s*[:=]\s*['"]?[^\s'"]{6,}`,
  heDob:         String.raw`(?:תאריך\s+לידה|ת\.?\s*לידה)\s*[:#=-]?\s*(?:\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}|\d{4}-\d{2}-\d{2})`,
  hePassport:    String.raw`(?:מספר\s+)?דרכון\s*[:#=-]?\s*(?=[A-Z0-9]*\d)[A-Z0-9]{6,9}\b`,

  // Europe
  euVat:         String.raw`\b(?:vat|uid|tva|ust-?id(?:nr)?)\s*(?:number|no\.?|id|#)?\s*[:#=]?\s*(?:AT|BE|BG|CY|CZ|DE|DK|EE|EL|ES|FI|FR|HR|HU|IE|IT|LT|LU|LV|MT|NL|PL|PT|RO|SE|SI|SK)[A-Z0-9]{7,12}\b`,

  // United Kingdom
  ukNino:        String.raw`\b(?!BG|GB|NK|KN|TN|NT|ZZ)[A-CEGHJ-PR-TW-Z][A-CEGHJ-NPR-TW-Z]\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-D]\b`,
  ukSortCode:    String.raw`\b(?:sort\s*code)\s*[:#=]?\s*\d{2}-\d{2}-\d{2}\b`,
  ukNhsNumber:   String.raw`\b(?:nhs)\s*(?:number|no\.?|#)?\s*[:#=]?\s*\d{3}[\s-]?\d{3}[\s-]?\d{4}\b`,
} as const

// ── Localized messages for reused templateRules ──────────────────────────────
const R = templateRules

const MSG = {
  cardNumber:       { en: 'Credit card numbers cannot be pasted into AI tools', he: 'לא ניתן להדביק מספרי כרטיס אשראי בכלי AI' },
  cardCvv:          { en: 'Card security codes (CVV/CVC) cannot be shared with AI tools', he: 'לא ניתן לשתף קוד אבטחה של כרטיס (CVV/CVC) בכלי AI' },
  cardExpiry:       { en: 'This looks like a card expiry date. Confirm before sharing.', he: 'נראה כמו תוקף כרטיס אשראי. בדוק לפני שליחה.' },
  routingNumber:    { en: 'Bank routing numbers cannot be shared with AI tools', he: 'לא ניתן לשתף מספרי ניתוב בנק בכלי AI' },
  bankAccount:      { en: 'Bank account numbers cannot be shared with AI tools', he: 'לא ניתן לשתף מספרי חשבון בנק בכלי AI' },
  iban:             { en: 'IBAN account numbers cannot be shared with AI tools', he: 'לא ניתן לשתף מספרי חשבון IBAN בכלי AI' },
  swiftCode:        { en: 'This looks like a SWIFT/BIC code. Confirm before sharing wire details.', he: 'זוהה קוד SWIFT/BIC. בדוק לפני שליחת פרטי העברה.' },
  wireKeywords:     { en: 'This text may contain wire or payment instructions', he: 'הטקסט עשוי להכיל הוראות העברה בנקאית או פרטי תשלום' },
  cryptoWallet:     { en: 'This looks like a crypto wallet address. Confirm before sharing.', he: 'זוהתה כתובת ארנק קריפטו. בדוק לפני שליחה.' },
  cryptoSecrets:    { en: 'Wallet recovery phrases and private keys cannot be shared with AI tools', he: 'לא ניתן לשתף ביטויי שחזור (Seed Phrase) או מפתחות ארנק בכלי AI' },

  ssn:              { en: 'Social Security Numbers cannot be shared with AI tools', he: 'לא ניתן לשתף מספרי ביטוח לאומי אמריקאי (SSN) בכלי AI' },
  itin:             { en: 'Taxpayer Identification Numbers (ITIN) cannot be shared with AI tools', he: 'לא ניתן לשתף מספרי זיהוי מס (ITIN) בכלי AI' },
  ein:              { en: 'Employer ID numbers (EIN) cannot be shared with AI tools', he: 'לא ניתן לשתף מזהי מעסיק (EIN) בכלי AI' },
  dob:              { en: 'Dates of birth tied to a person cannot be shared with AI tools', he: 'לא ניתן לשתף תאריכי לידה של לקוחות או עובדים בכלי AI' },
  passport:         { en: 'Passport numbers cannot be shared with AI tools', he: 'לא ניתן לשתף מספרי דרכון בכלי AI' },
  driversLicense:   { en: "Driver's license numbers cannot be shared with AI tools", he: 'לא ניתן לשתף מספרי רישיון נהיגה בכלי AI' },
  ilTz:             { en: 'Israeli ID numbers (Teudat Zehut) cannot be shared with AI tools', he: 'זוהתה תעודת זהות ישראלית (ת.ז.). לא ניתן לשתף מידע זה בכלי AI' },
  ilBank:           { en: 'Israeli bank and branch account details cannot be shared with AI tools', he: 'זוהו פרטי בנק, סניף וחשבון. לא ניתן לשתף מידע זה בכלי AI' },
  ilCompany:        { en: 'This looks like an Israeli company/tax ID (ח.פ./ע.מ.). Confirm before sharing.', he: 'זוהה מספר ח.פ. או עוסק מורשה. בדוק לפני שליחה.' },
  euVat:            { en: 'This looks like an EU VAT registration number. Confirm before sharing.', he: 'זוהה מספר מע״מ אירופאי (VAT). בדוק לפני שליחה.' },
  gdprSpecial:      { en: 'This may contain GDPR special-category personal data. Review before sharing.', he: 'הטקסט עשוי להכיל מידע אישי רגיש הכפוף ל-GDPR. בדוק לפני שליחה.' },
  ukNino:           { en: 'UK National Insurance numbers cannot be shared with AI tools', he: 'לא ניתן לשתף מספר ביטוח לאומי בריטי (NINO) בכלי AI' },
  ukSortCode:       { en: 'UK bank sort codes cannot be shared with AI tools', he: 'לא ניתן לשתף קוד סניף בנק בריטי (Sort Code) בכלי AI' },
  ukNhs:            { en: 'UK NHS numbers cannot be shared with AI tools', he: 'לא ניתן לשתף מספרי NHS בכלי AI' },

  apiKeys:          { en: 'API keys and credentials cannot be shared with AI tools', he: 'לא ניתן לשתף מפתחות API או אישורי גישה בכלי AI' },
  envSecrets:       { en: 'Secrets in config or .env files cannot be shared with AI tools', he: 'לא ניתן לשתף סודות מתוך קובצי קונפיגורציה או .env בכלי AI' },
  passwords:        { en: 'Passwords and access codes cannot be shared with AI tools', he: 'זוהתה סיסמה או קוד גישה. לא ניתן לשתף מידע זה בכלי AI' },
  portalLogins:     { en: 'This may contain portal login credentials. Confirm before sharing.', he: 'הטקסט עשוי להכיל פרטי התחברות לפורטל (בנק / רשות המסים / מערכת). בדוק לפני שליחה.' },
  aiKeys:           { en: 'AI provider API keys (OpenAI / Anthropic) cannot be shared with AI tools', he: 'לא ניתן לשתף מפתחות API של OpenAI / Anthropic בכלי AI' },
  cloudKeys:        { en: 'Cloud provider credentials (AWS / GCP / Azure) cannot be shared with AI tools', he: 'לא ניתן לשתף מפתחות ענן (AWS / GCP / Azure) בכלי AI' },
  vcsKeys:          { en: 'GitHub / GitLab / SaaS tokens cannot be shared with AI tools', he: 'לא ניתן לשתף טוקנים של GitHub / GitLab / Slack / SaaS בכלי AI' },
  stripeKey:        { en: 'Stripe live secret keys cannot be shared with AI tools', he: 'לא ניתן לשתף מפתחות Stripe פרודקשן בכלי AI' },
  jwt:              { en: 'Session and JWT tokens cannot be shared with AI tools', he: 'לא ניתן לשתף טוקנים של סשן או JWT בכלי AI' },
  databaseUrl:      { en: 'Database connection strings with embedded passwords cannot be shared with AI tools', he: 'לא ניתן לשתף מחרוזות חיבור למסד נתונים עם סיסמה בכלי AI' },
  privateKey:       { en: 'Private keys (SSH / TLS / PGP) must never be shared with AI tools', he: 'אין לשתף מפתחות פרטיים (SSH / TLS / PGP) בכלי AI' },
  entropy:          { en: 'This looks like a random secret or token. Confirm before sharing.', he: 'זוהתה מחרוזת אקראית שנראית כמו טוקן או מפתח סודי. בדוק לפני שליחה.' },

  internalIp:       { en: 'This contains an internal IP address. Confirm before sharing.', he: 'הפרומפט מכיל כתובת IP פנימית. בדוק לפני שליחה.' },
  internalHost:     { en: 'This contains an internal hostname. Confirm before sharing.', he: 'הפרומפט מכיל שם שרת פנימי. בדוק לפני שליחה.' },
  proprietaryCode:  { en: 'This content is marked as proprietary or confidential code.', he: 'התוכן מסומן כקוד קנייני או סוד מסחרי. בדוק לפני שליחה.' },
  secIncident:      { en: 'This may contain security incident, vulnerability, or pentest details.', he: 'הטקסט עשוי להכיל פרטי אירוע סייבר, חולשה או דוח חדירה. בדוק לפני שליחה.' },

  privilege:        { en: 'Privileged legal materials cannot be shared with AI tools', he: 'לא ניתן לשתף חומר משפטי תחת חיסיון עו״ד-לקוח בכלי AI' },
  courtRestricted:  { en: 'Sealed or court-restricted materials cannot be shared with AI tools', he: 'לא ניתן לשתף מסמכים תחת צו איסור פרסום או דלתיים סגורות בכלי AI' },
  caseNumber:       { en: 'This looks like a court case or matter number. Confirm before sharing.', he: 'זוהה מספר תיק בית משפט. ודא שהתיק אינו חסוי לפני שליחה.' },
  contracts:        { en: 'This text may contain confidential contract, NDA, or deal terms.', he: 'הטקסט עשוי להכיל חוזה, הסכם סודיות (NDA) או תנאי עסקה חסויים.' },
  legalScore:       { en: 'This looks like a pasted legal document. Make sure it is not confidential.', he: 'נראה שהדבקת מסמך משפטי ארוך. ודא שאין בו פרטים חסויים.' },
  realEstateDeeds:  { en: 'This text may contain property deed, mortgage, or escrow details.', he: 'הטקסט עשוי להכיל פרטי נסח טאבו, משכנתא או חשבון נאמנות.' },
  hrDisciplinary:   { en: 'Sensitive employee relations / disciplinary files cannot be shared with AI tools', he: 'לא ניתן לשתף פרוטוקול שימוע, מכתב פיטורים או תיק משמעתי בכלי AI' },

  phiIds:           { en: 'Medical record and patient identifiers cannot be shared with AI tools', he: 'לא ניתן לשתף מזהה מטופל או מספר תיק רפואי בכלי AI' },
  clinicalNotes:    { en: 'Clinical notes and patient summaries cannot be shared with AI tools', he: 'זוהה סיכום ביקור או רשומה קלינית של מטופל. לא ניתן לשתף בכלי AI' },
  diagnosisCode:    { en: 'This looks like a diagnosis code. Make sure it is not linked to a patient.', he: 'זוהה קוד אבחנה (ICD-10). ודא שאינו מקושר למטופל מזוהה.' },
  phiGeneral:       { en: 'This may contain patient health information. Review before sharing.', he: 'הטקסט עשוי להכיל מידע רפואי של מטופל. בדוק לפני שליחה.' },
  sensitiveHealth:  { en: 'This may contain specially protected health or psychiatric information.', he: 'הטקסט עשוי להכיל מידע רפואי, פסיכיאטרי או גנטי רגיש במיוחד.' },
  healthBilling:    { en: 'This may contain medical insurance, claim, or HMO billing details.', he: 'הטקסט עשוי להכיל פרטי תביעת ביטוח רפואי, טופס 17 או חיוב מטופל.' },

  taxDocs:          { en: 'This text may contain client tax returns, forms, or financial statements.', he: 'הטקסט עשוי להכיל דוח מס, טופס 106, שומת מס או מאזן בוחן של לקוח.' },
  payroll:          { en: 'This text may contain payroll, salary slips, or employee compensation data.', he: 'הטקסט עשוי להכיל תלוש שכר, טבלת שכר או נתוני תגמול עובדים.' },
  mnpi:             { en: 'Material non-public financial information cannot be shared with AI tools', he: 'לא ניתן לשתף מידע פנים או דוחות כספיים לפני פרסום בכלי AI' },

  classification:   { en: 'This content is marked confidential or for internal use only.', he: 'התוכן מסומן כסודי או לשימוש פנימי בלבד. בדוק לפני שליחה.' },
  commercial:       { en: 'This may contain internal pricing, client lists, or strategic materials.', he: 'הטקסט עשוי להכיל מחירון פנימי, רשימת לקוחות, שולי רווח או מצגת הנהלה.' },
  studentPrivacy:   { en: 'Student academic records and assessments cannot be shared with AI tools', he: 'לא ניתן לשתף גיליון ציונים, אבחון דידקטי או תיק תלמיד בכלי AI' },
  prepubResearch:   { en: 'This may contain unpublished research or patent drafts.', he: 'הטקסט עשוי להכיל מחקר לפני פרסום או טיוטת פטנט.' },
  customTerms:      { en: 'This prompt mentions a protected company, client, or project name.', he: 'הפרומפט מכיל שם של חברה, לקוח או פרויקט שהוגדר כמוגן בארגון שלך.' },
} as const

// ── Bilingual keyword helpers ────────────────────────────────────────────────
function mergeKeywords(enList: string[], heList: string[], lang: LangKey, alsoEnglish: boolean): string[] {
  if (lang === 'en') return [...enList]
  return alsoEnglish ? [...heList, ...enList] : [...heList]
}

// ── Pack Metadata ────────────────────────────────────────────────────────────
const PACK_META: Record<OnboardingPackId, { name: BilingualText; description: BilingualText }> = {
  dev_secrets: {
    name:        { en: 'API Keys, Cloud & Dev Secrets', he: 'מפתחות API, ענן וסודות פיתוח' },
    description: { en: 'API keys, cloud tokens, .env secrets, database URLs, and private keys', he: 'מפתחות ענן, קובצי .env, מחרוזות חיבור DB, טוקנים ומפתחות פרטיים' },
  },
  passwords: {
    name:        { en: 'Passwords & Portal Logins', he: 'סיסמאות ופרטי התחברות לפורטלים' },
    description: { en: 'Account passwords, access codes, and bank/tax/client portal credentials', he: 'סיסמאות, קודי גישה ופרטי התחברות לבנקים, רשות המסים ומערכות לקוחות' },
  },
  payments: {
    name:        { en: 'Payment Cards & Banking', he: 'כרטיסי אשראי ופרטי בנק' },
    description: { en: 'Credit cards, CVV, bank accounts, IBANs, routing numbers, and wire details', he: 'כרטיסי אשראי, CVV, חשבונות בנק, IBAN והוראות העברה בנקאית' },
  },
  pii: {
    name:        { en: 'Personal & Client IDs (PII)', he: 'פרטים אישיים ומזהי לקוחות (ת.ז. / PII)' },
    description: { en: 'Regional government IDs, passports, driver licenses, and dates of birth', he: 'תעודות זהות לפי אזור, דרכונים, רישיונות נהיגה ותאריכי לידה' },
  },
  code_infra: {
    name:        { en: 'Proprietary Code & Internal Infra', he: 'קוד מקור ותשתיות פנימיות' },
    description: { en: 'Internal IPs, private hostnames, and proprietary source code markers', he: 'כתובות IP פנימיות, שמות שרתים ארגוניים וסימוני קוד קנייני' },
  },
  contracts: {
    name:        { en: 'Contracts, NDAs & Legal Docs', he: 'חוזים, הסכמי סודיות ומסמכים משפטיים' },
    description: { en: 'Attorney-client privilege, sealed filings, NDAs, deals, and pasted agreements', he: 'חיסיון עו״ד-לקוח, דלתיים סגורות, הסכמי סודיות, חוזים ומסמכים משפטיים' },
  },
  phi: {
    name:        { en: 'Medical & Patient Records (PHI)', he: 'רשומות רפואיות ומידע על מטופלים' },
    description: { en: 'Patient identifiers, clinical notes, diagnosis codes, and insurance claims', he: 'מזהי מטופל, סיכומי ביקור, אבחנות, מרשמים וטופס 17 / תביעות' },
  },
  finance_hr: {
    name:        { en: 'Tax, Payroll & Financials', he: 'שכר, משאבי אנוש ודוחות כספיים' },
    description: { en: 'Tax filings, salary slips, payroll sheets, ledgers, and unreleased financials', he: 'טופס 106, דוחות מס, תלושי שכר, טבלאות שכר ודוחות כספיים לפני פרסום' },
  },
  business: {
    name:        { en: 'Client Lists, Pricing & Strategy', he: 'רשימות לקוחות, תמחור ואסטרטגיה' },
    description: { en: 'Confidential markings, pricing matrices, client lists, and board materials', he: 'סימוני סודיות, מחירונים פנימיים, רשימות לקוחות ומצגות דירקטוריון' },
  },
}

function fromTemplate(
  id: string,
  tpl: TemplateSeedRule,
  msg: BilingualText,
  lang: LangKey,
  posture: OnboardingPosture,
  override?: 'warn' | 'block',
  forceAction?: 'warn' | 'block',
): ComposedRule {
  const action = applyPosture(forceAction ?? tpl.action, posture, override)
  return {
    id,
    kind: tpl.kind,
    ...(tpl.keywords ? { keywords: [...tpl.keywords] } : {}),
    ...(tpl.pattern ? { pattern: tpl.pattern } : {}),
    action,
    message: loc(msg, lang),
    reportLevel: reportLevelFor(action),
  }
}

function patternRule(
  id: string,
  pattern: string,
  baseAction: 'warn' | 'block',
  msg: BilingualText,
  lang: LangKey,
  posture: OnboardingPosture,
  override?: 'warn' | 'block',
): ComposedRule {
  const action = applyPosture(baseAction, posture, override)
  return {
    id,
    kind: 'pattern',
    pattern,
    action,
    message: loc(msg, lang),
    reportLevel: reportLevelFor(action),
  }
}

function keywordRule(
  id: string,
  enList: string[],
  heList: string[],
  baseAction: 'warn' | 'block',
  msg: BilingualText,
  lang: LangKey,
  alsoEnglish: boolean,
  posture: OnboardingPosture,
  override?: 'warn' | 'block',
): ComposedRule {
  const action = applyPosture(baseAction, posture, override)
  return {
    id,
    kind: 'keyword',
    keywords: mergeKeywords(enList, heList, lang, alsoEnglish),
    action,
    message: loc(msg, lang),
    reportLevel: reportLevelFor(action),
  }
}

function dedupeRules(rules: ComposedRule[]): ComposedRule[] {
  const seen = new Set<string>()
  const out: ComposedRule[] = []
  for (const r of rules) {
    if (seen.has(r.id)) continue
    seen.add(r.id)
    out.push(r)
  }
  return out
}

// ── Pack Builders ────────────────────────────────────────────────────────────
function buildPackRules(
  packId: OnboardingPackId,
  input: GuidedOnboardingInput,
  lang: LangKey,
  alsoEnglish: boolean,
): ComposedRule[] {
  const { region, posture, specialties, extraAnswer, subjectActionOverrides } = input
  const specSet = new Set(specialties)
  const ov = subjectActionOverrides?.[packId]
  const rules: ComposedRule[] = []

  switch (packId) {
    case 'dev_secrets': {
      rules.push(
        fromTemplate('genericApiKey', R.genericApiKey, MSG.apiKeys, lang, posture, ov),
        fromTemplate('secretAssignment', R.secretAssignment, MSG.envSecrets, lang, posture, ov),
        fromTemplate('passwordAssignment', R.passwordAssignment, MSG.passwords, lang, posture, ov),
        fromTemplate('openAiKey', R.openAiKey, MSG.aiKeys, lang, posture, ov),
        fromTemplate('awsAccessKey', R.awsAccessKey, MSG.cloudKeys, lang, posture, ov),
        fromTemplate('awsSecretKey', R.awsSecretKey, MSG.cloudKeys, lang, posture, ov),
        fromTemplate('googleApiKey', R.googleApiKey, MSG.cloudKeys, lang, posture, ov),
        fromTemplate('azureConnectionString', R.azureConnectionString, MSG.cloudKeys, lang, posture, ov),
        fromTemplate('githubToken', R.githubToken, MSG.vcsKeys, lang, posture, ov),
        fromTemplate('gitlabToken', R.gitlabToken, MSG.vcsKeys, lang, posture, ov),
        fromTemplate('slackToken', R.slackToken, MSG.vcsKeys, lang, posture, ov),
        fromTemplate('webhookUrl', R.webhookUrl, MSG.vcsKeys, lang, posture, ov),
        fromTemplate('saasTokens', R.saasTokens, MSG.vcsKeys, lang, posture, ov),
        fromTemplate('stripeKey', R.stripeKey, MSG.stripeKey, lang, posture, ov),
        fromTemplate('jwt', R.jwt, MSG.jwt, lang, posture, ov),
        fromTemplate('databaseUrl', R.databaseUrl, MSG.databaseUrl, lang, posture, ov),
        fromTemplate('privateKey', R.privateKey, MSG.privateKey, lang, posture, ov),
        fromTemplate(
          'highEntropyToken',
          R.highEntropyToken,
          MSG.entropy,
          lang,
          posture,
          ov,
          specSet.has('sec_iam') ? 'block' : undefined,
        ),
      )
      if (lang === 'he') {
        rules.push(patternRule('hePassword', regionalPatterns.hePassword, 'block', MSG.passwords, lang, posture, ov))
      }
      break
    }

    case 'passwords': {
      rules.push(fromTemplate('passwordAssignment', R.passwordAssignment, MSG.passwords, lang, posture, ov))
      if (lang === 'he' || region === 'il') {
        rules.push(patternRule('hePassword', regionalPatterns.hePassword, 'block', MSG.passwords, lang, posture, ov))
      }
      rules.push(keywordRule(
        'portalLogins',
        ['login credentials', 'portal password', 'bank login', 'account password', 'admin password'],
        ['קוד משתמש', 'סיסמת כניסה', 'פרטי התחברות', 'שם משתמש וסיסמה', 'סיסמת בנק', 'קוד זיהוי'],
        'warn',
        MSG.portalLogins,
        lang,
        alsoEnglish,
        posture,
        ov,
      ))
      break
    }

    case 'payments': {
      rules.push(
        fromTemplate('cardNumber', R.cardNumber, MSG.cardNumber, lang, posture, ov),
        fromTemplate('cardCvv', R.cardCvv, MSG.cardCvv, lang, posture, ov),
        fromTemplate('cardExpiry', R.cardExpiry, MSG.cardExpiry, lang, posture, ov),
        fromTemplate('iban', R.iban, MSG.iban, lang, posture, ov),
        fromTemplate('bankAccount', R.bankAccount, MSG.bankAccount, lang, posture, ov),
      )
      if (region === 'us' || region === 'global') {
        rules.push(fromTemplate('routingNumber', R.routingNumber, MSG.routingNumber, lang, posture, ov))
      }
      if (region === 'il') {
        rules.push(patternRule('ilBankAccount', regionalPatterns.ilBankAccount, 'block', MSG.ilBank, lang, posture, ov))
      }
      if (region === 'uk') {
        rules.push(patternRule('ukSortCode', regionalPatterns.ukSortCode, 'block', MSG.ukSortCode, lang, posture, ov))
      }
      rules.push(
        fromTemplate('swiftCode', R.swiftCode, MSG.swiftCode, lang, posture, ov),
        keywordRule(
          'wireKeywords',
          ['wire instructions', 'wire transfer details', 'beneficiary account', 'beneficiary bank', 'remittance details'],
          ['הוראות העברה בנקאית', 'העברה בנקאית', 'חשבון מוטב', 'פרטי מוטב', 'מספר סניף וחשבון'],
          'warn',
          MSG.wireKeywords,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
      )
      if (specSet.has('fin_crypto') || input.field === 'finance') {
        rules.push(
          fromTemplate('cryptoWallet', R.cryptoWallet, MSG.cryptoWallet, lang, posture, ov),
          keywordRule(
            'cryptoSecrets',
            ['seed phrase', 'recovery phrase', 'mnemonic phrase', 'wallet private key'],
            ['ביטוי שחזור', 'מפתח פרטי של ארנק', 'מילות שחזור'],
            'block',
            MSG.cryptoSecrets,
            lang,
            alsoEnglish,
            posture,
            ov,
          ),
        )
      }
      break
    }

    case 'pii': {
      if (region === 'il') {
        rules.push(
          patternRule('ilTeudatZehut', regionalPatterns.ilTeudatZehut, 'block', MSG.ilTz, lang, posture, ov),
          patternRule('ilCompanyId', regionalPatterns.ilCompanyId, 'warn', MSG.ilCompany, lang, posture, ov),
          patternRule('heDob', regionalPatterns.heDob, 'block', MSG.dob, lang, posture, ov),
          patternRule('hePassport', regionalPatterns.hePassport, 'block', MSG.passport, lang, posture, ov),
        )
      }
      if (region === 'us' || region === 'global') {
        rules.push(
          fromTemplate('ssn', R.ssn, MSG.ssn, lang, posture, ov),
          fromTemplate('ssnLabeled', R.ssnLabeled, MSG.ssn, lang, posture, ov),
        )
      }
      if (region === 'us') {
        rules.push(
          fromTemplate('itin', R.itin, MSG.itin, lang, posture, ov),
          fromTemplate('ein', R.ein, MSG.ein, lang, posture, ov),
        )
      }
      if (region === 'eu') {
        rules.push(
          patternRule('euVat', regionalPatterns.euVat, 'warn', MSG.euVat, lang, posture, ov),
          keywordRule(
            'gdprSpecial',
            ['data subject request', 'DSAR', 'special category data', 'biometric data', 'national id number'],
            ['בקשת עיון במידע', 'מאגר מידע רשום', 'מידע ביומטרי'],
            'warn',
            MSG.gdprSpecial,
            lang,
            alsoEnglish,
            posture,
            ov,
          ),
        )
      }
      if (region === 'uk') {
        rules.push(patternRule('ukNino', regionalPatterns.ukNino, 'block', MSG.ukNino, lang, posture, ov))
      }
      // Universal identity detectors
      rules.push(
        fromTemplate('dateOfBirth', R.dateOfBirth, MSG.dob, lang, posture, ov),
        fromTemplate('passport', R.passport, MSG.passport, lang, posture, ov),
        fromTemplate('driversLicense', R.driversLicense, MSG.driversLicense, lang, posture, ov),
      )
      if (specSet.has('ed_stu') || input.field === 'education') {
        rules.push(keywordRule(
          'studentPrivacy',
          ['student record', 'FERPA', 'IEP', 'grade transcript', 'student evaluation'],
          ['אבחון דידקטי', 'גיליון ציונים', 'תיק תלמיד', 'ועדת השמה', 'אבחון פסיכודידקטי'],
          'block',
          MSG.studentPrivacy,
          lang,
          alsoEnglish,
          posture,
          ov,
        ))
      }
      break
    }

    case 'code_infra': {
      rules.push(
        fromTemplate('internalIp', R.internalIp, MSG.internalIp, lang, posture, ov),
        fromTemplate('internalHostname', R.internalHostname, MSG.internalHost, lang, posture, ov),
        keywordRule(
          'proprietaryMarkers',
          ['proprietary', 'trade secret', 'do not distribute', 'internal use only', 'not for distribution', 'company confidential'],
          ['קוד קנייני', 'סוד מסחרי', 'לשימוש פנימי בלבד', 'אין להפיץ', 'קניין רוחני'],
          'warn',
          MSG.proprietaryCode,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
      )
      if (specSet.has('sec_soc') || input.field === 'security') {
        rules.push(keywordRule(
          'secIncident',
          ['pentest report', 'penetration test', 'zero-day', 'breach report', 'incident response', 'exploit PoC'],
          ['דוח חדירה', 'מבדק חדירה', 'אירוע סייבר', 'חולשה קריטית', 'דליפת מידע'],
          'block',
          MSG.secIncident,
          lang,
          alsoEnglish,
          posture,
          ov,
        ))
      }
      break
    }

    case 'contracts': {
      const contractAction: 'warn' | 'block' = extraAnswer === 'block_docs' ? 'block' : 'warn'
      rules.push(
        keywordRule(
          'privilege',
          ['attorney-client privilege', 'attorney client privilege', 'attorney work product', 'privileged and confidential', 'confidential settlement', 'without prejudice'],
          ['חיסיון עורך דין', 'חיסיון עו"ד', 'חיסיון עו״ד', 'חסוי ומוגן', 'הסכם פשרה חסוי', 'מבלי לפגוע בזכויות'],
          'block',
          MSG.privilege,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        keywordRule(
          'courtRestricted',
          ['filed under seal', 'under seal', 'subject to protective order', 'attorneys eyes only', 'grand jury', 'sealed document'],
          ['דלתיים סגורות', 'צו איסור פרסום', 'אסור בפרסום', 'חסוי לעיון'],
          'block',
          MSG.courtRestricted,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        fromTemplate('caseNumber', R.caseNumber, MSG.caseNumber, lang, posture, ov),
        keywordRule(
          'contractKeywords',
          ['non-disclosure agreement', 'confidentiality agreement', 'term sheet', 'letter of intent', 'merger agreement', 'share purchase agreement', 'due diligence report'],
          ['הסכם סודיות', 'מזכר הבנות', 'הסכם מייסדים', 'הסכם השקעה', 'בדיקת נאותות', 'הסכם רכישה'],
          contractAction,
          MSG.contracts,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        fromTemplate('legalDocumentScore', R.legalDocumentScore, MSG.legalScore, lang, posture, ov, contractAction),
      )
      if (region === 'il') {
        rules.push(patternRule('ilCourtCase', regionalPatterns.ilCourtCase, 'warn', MSG.caseNumber, lang, posture, ov))
      }
      if (specSet.has('re_deals') || specSet.has('re_mort') || input.field === 'real_estate') {
        rules.push(keywordRule(
          'realEstateDeeds',
          ['escrow instructions', 'purchase agreement', 'title deed', 'mortgage underwriting', 'credit report'],
          ['נסח טאבו', 'חשבון נאמנות', 'הסכם מכר', 'אישור עקרוני', 'תמהיל משכנתא', 'דוח נתוני אשראי'],
          'warn',
          MSG.realEstateDeeds,
          lang,
          alsoEnglish,
          posture,
          ov,
        ))
      }
      if (specSet.has('hr_rel') || specSet.has('leg_priv')) {
        rules.push(keywordRule(
          'hrDisciplinary',
          ['termination agreement', 'performance improvement plan', 'disciplinary notice', 'severance agreement'],
          ['פרוטוקול שימוע', 'שימוע לפני פיטורים', 'מכתב פיטורים', 'הסכם פרישה'],
          'block',
          MSG.hrDisciplinary,
          lang,
          alsoEnglish,
          posture,
          ov,
        ))
      }
      break
    }

    case 'phi': {
      rules.push(
        fromTemplate('medicalRecordNumber', R.medicalRecordNumber, MSG.phiIds, lang, posture, ov),
        fromTemplate('healthPlanId', R.healthPlanId, MSG.phiIds, lang, posture, ov),
        fromTemplate('prescriptionNumber', R.prescriptionNumber, MSG.phiIds, lang, posture, ov),
        fromTemplate('patientName', R.patientName, MSG.phiIds, lang, posture, ov),
        fromTemplate('clinicalNoteHeaders', R.clinicalNoteHeaders, MSG.clinicalNotes, lang, posture, ov),
        fromTemplate('diagnosisCode', R.diagnosisCode, MSG.diagnosisCode, lang, posture, ov),
        fromTemplate('claimNumber', R.claimNumber, MSG.healthBilling, lang, posture, ov),
        keywordRule(
          'phiIdentifiers',
          ['patient name', 'medical record', 'health plan beneficiary', 'protected health information'],
          ['שם מטופל', 'תיק רפואי', 'סיכום אשפוז', 'סיכום מחלה', 'סיכום ביקור', 'אנמנזה'],
          'block',
          MSG.phiIds,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        keywordRule(
          'phiGeneral',
          ['diagnosis', 'HIPAA', 'treatment plan', 'lab results', 'discharge summary', 'progress note', 'medication list'],
          ['אבחנה רפואית', 'תוצאות מעבדה', 'תוכנית טיפול', 'רשימת תרופות', 'הפניה רפואית'],
          'warn',
          MSG.phiGeneral,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        keywordRule(
          'sensitiveHealth',
          ['HIV positive', 'substance use disorder', 'psychotherapy notes', 'psychiatric evaluation', 'mental health record', 'genetic test results'],
          ['פסיכותרפיה', 'הערכה פסיכיאטרית', 'בריאות הנפש', 'בדיקה גנטית', 'טיפול נפשי'],
          'block',
          MSG.sensitiveHealth,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        keywordRule(
          'healthBilling',
          ['explanation of benefits', 'prior authorization', 'insurance claim', 'health declaration'],
          ['טופס 17', 'התחייבות קופת חולים', 'תביעת ביטוח בריאות', 'הצהרת בריאות', 'מספר פוליסה'],
          'warn',
          MSG.healthBilling,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
      )
      if (region === 'us') {
        rules.push(
          fromTemplate('medicareMbi', R.medicareMbi, MSG.phiIds, lang, posture, ov),
          fromTemplate('deaNumber', R.deaNumber, MSG.phiIds, lang, posture, ov),
        )
      }
      if (region === 'uk') {
        rules.push(patternRule('ukNhsNumber', regionalPatterns.ukNhsNumber, 'block', MSG.ukNhs, lang, posture, ov))
      }
      break
    }

    case 'finance_hr': {
      const payrollAction: 'warn' | 'block' =
        specSet.has('fin_payroll') || specSet.has('hr_comp') ? 'block' : 'warn'
      rules.push(
        keywordRule(
          'taxDocs',
          ['tax return', 'bank statement', 'brokerage statement', 'form 1040', 'W-2', 'W-9', 'Form 1099', 'schedule K-1', 'general ledger', 'trial balance'],
          ['טופס 106', 'טופס 1301', 'דוח שנתי', 'שומת מס', 'מאזן בוחן', 'כרטסת לקוח', 'דף בנק', 'הצהרת הון'],
          'warn',
          MSG.taxDocs,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        keywordRule(
          'payroll',
          ['payroll register', 'payroll report', 'salary schedule', 'employee compensation', 'pay stub', 'bonus table', 'equity grant'],
          ['תלוש שכר', 'ריכוז שכר', 'טבלת שכר', 'העלאת שכר', 'חבילת אופציות', 'נתוני שכר'],
          payrollAction,
          MSG.payroll,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        keywordRule(
          'materialNonPublic',
          ['material non-public', 'MNPI', 'inside information', 'draft earnings release', 'unreleased earnings', 'embargoed until', 'cap table'],
          ['מידע פנים', 'דוח רבעוני לפני פרסום', 'טבלת אחזקות', 'הערכת שווי חסויה', 'לפני פרסום לבורסה'],
          'block',
          MSG.mnpi,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
      )
      break
    }

    case 'business': {
      rules.push(
        keywordRule(
          'classification',
          ['CONFIDENTIAL', 'TOP SECRET', 'RESTRICTED', 'FOR INTERNAL USE ONLY', 'DO NOT DISTRIBUTE', 'COMPANY CONFIDENTIAL'],
          ['סודי ביותר', 'סודי', 'לשימוש פנימי בלבד', 'אין להפיץ', 'שמור'],
          'warn',
          MSG.classification,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
        keywordRule(
          'commercial',
          ['pricing sheet', 'discount matrix', 'board deck', 'customer export', 'CRM export', 'supplier pricing', 'wholesale cost', 'training dataset'],
          ['מחירון פנימי', 'טבלת הנחות', 'הצעת מחיר חסויה', 'מצגת דירקטוריון', 'מצגת משקיעים', 'רשימת לקוחות', 'ייצוא לקוחות', 'עלות ספק', 'שולי רווח'],
          'warn',
          MSG.commercial,
          lang,
          alsoEnglish,
          posture,
          ov,
        ),
      )
      if (specSet.has('ed_rnd') || input.field === 'education') {
        rules.push(keywordRule(
          'prepubResearch',
          ['unpublished manuscript', 'patent draft', 'invention disclosure', 'grant proposal draft'],
          ['לפני פרסום', 'טיוטת פטנט', 'בקשת מענק', 'גילוי המצאה'],
          'warn',
          MSG.prepubResearch,
          lang,
          alsoEnglish,
          posture,
          ov,
        ))
      }
      break
    }
  }

  return dedupeRules(rules)
}

// ── Main Composer ────────────────────────────────────────────────────────────
export function composeOnboardingPolicy(input: GuidedOnboardingInput): ComposedSubject[] {
  const lang = pickLang(input.language)
  const alsoEnglish = input.alsoEnglish ?? (lang !== 'en')
  const disabled = new Set(input.disabledSubjects ?? [])
  const subjects: ComposedSubject[] = []

  // Deduplicate selected packs while keeping deterministic display order
  const packOrder: OnboardingPackId[] = [
    'dev_secrets', 'passwords', 'payments', 'pii', 'code_infra',
    'contracts', 'phi', 'finance_hr', 'business',
  ]
  const selectedSet = new Set(input.selectedPacks)

  for (const packId of packOrder) {
    if (!selectedSet.has(packId)) continue
    if (disabled.has(packId)) continue

    const rules = buildPackRules(packId, input, lang, alsoEnglish)
    if (rules.length === 0) continue

    const meta = PACK_META[packId]
    subjects.push({
      id: packId,
      name: loc(meta.name, lang),
      description: loc(meta.description, lang),
      rules,
    })
  }

  // Protected organization / client / project names
  const cleanTerms = Array.from(
    new Set(
      (input.customTerms ?? [])
        .map(t => t.trim())
        .filter(t => t.length >= 2 && t.length <= 80),
    ),
  ).slice(0, 50)

  if (cleanTerms.length > 0 && !disabled.has('custom')) {
    const customAction = applyPosture('block', input.posture, input.subjectActionOverrides?.custom)
    subjects.push({
      id: 'custom',
      name: lang === 'he' ? 'כללים מותאמים לארגון שלך' : 'Organization & Custom Guardrails',
      description: lang === 'he'
        ? 'שמות חברה, לקוחות ופרויקטים שהוגדרו כמוגנים בארגון'
        : 'Protected company, client, and internal project names',
      rules: [{
        id: 'customTerms',
        kind: 'keyword',
        keywords: cleanTerms,
        action: customAction,
        message: loc(MSG.customTerms, lang),
        reportLevel: reportLevelFor(customAction),
      }],
    })
  }

  return subjects
}

// ── Basic Safety Net (for 1-click Skip with protection) ──────────────────────
export function composeSafetyNetPolicy(language = 'en'): ComposedSubject[] {
  const lang = pickLang(language)
  return [
    {
      id: 'safety_secrets',
      name: lang === 'he' ? 'מפתחות API וסיסמאות (רשת ביטחון)' : 'API Keys & Passwords (Safety Net)',
      description: lang === 'he'
        ? 'חסימה בסיסית של מפתחות ענן, סיסמאות ומפתחות פרטיים'
        : 'Baseline protection against pasting API keys, passwords, and private keys',
      rules: [
        fromTemplate('genericApiKey', R.genericApiKey, MSG.apiKeys, lang, 'balanced'),
        fromTemplate('openAiKey', R.openAiKey, MSG.aiKeys, lang, 'balanced'),
        fromTemplate('awsAccessKey', R.awsAccessKey, MSG.cloudKeys, lang, 'balanced'),
        fromTemplate('githubToken', R.githubToken, MSG.vcsKeys, lang, 'balanced'),
        fromTemplate('privateKey', R.privateKey, MSG.privateKey, lang, 'balanced'),
        fromTemplate('passwordAssignment', R.passwordAssignment, MSG.passwords, lang, 'balanced'),
        ...(lang === 'he' ? [patternRule('hePassword', regionalPatterns.hePassword, 'block', MSG.passwords, lang, 'balanced')] : []),
      ],
    },
    {
      id: 'safety_cards',
      name: lang === 'he' ? 'כרטיסי אשראי (רשת ביטחון)' : 'Payment Cards (Safety Net)',
      description: lang === 'he'
        ? 'חסימה בסיסית של מספרי כרטיס אשראי ו-CVV'
        : 'Baseline protection against pasting credit card numbers and security codes',
      rules: [
        fromTemplate('cardNumber', R.cardNumber, MSG.cardNumber, lang, 'balanced'),
        fromTemplate('cardCvv', R.cardCvv, MSG.cardCvv, lang, 'balanced'),
      ],
    },
  ]
}
