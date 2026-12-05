import { describe, it, expect } from 'vitest'
import {
  composeOnboardingPolicy,
  composeSafetyNetPolicy,
  regionalPatterns,
  type GuidedOnboardingInput,
  type OnboardingFieldSlug,
  type OnboardingPackId,
  type OnboardingRegion,
} from './catalog.js'

const ALL_PACKS: OnboardingPackId[] = [
  'dev_secrets', 'passwords', 'payments', 'pii', 'code_infra',
  'contracts', 'phi', 'finance_hr', 'business',
]

const ALL_REGIONS: OnboardingRegion[] = ['il', 'us', 'eu', 'uk', 'global']

const ALL_FIELDS: OnboardingFieldSlug[] = [
  'software', 'finance', 'legal', 'healthcare', 'hr', 'sales',
  'real_estate', 'security', 'ecommerce', 'executive', 'education', 'other',
]

function baseInput(overrides: Partial<GuidedOnboardingInput> = {}): GuidedOnboardingInput {
  return {
    language: 'en',
    alsoEnglish: true,
    region: 'us',
    teamSize: 'small',
    field: 'software',
    specialties: ['sw_cloud', 'sw_backend'],
    selectedPacks: ['dev_secrets', 'code_infra', 'pii'],
    posture: 'balanced',
    ...overrides,
  }
}

describe('composeOnboardingPolicy — structural invariants', () => {
  it('compiles every generated pattern cleanly with gi flags across all regions & languages', () => {
    for (const region of ALL_REGIONS) {
      for (const language of ['en', 'he']) {
        const subjects = composeOnboardingPolicy(baseInput({
          region,
          language,
          field: 'finance',
          specialties: ['fin_cpa', 'fin_payroll', 'fin_crypto', 'hr_rel', 'ed_stu', 'ed_rnd', 'sec_soc'],
          selectedPacks: ALL_PACKS,
          customTerms: ['Project Apollo', 'פרויקט אופק'],
        }))

        expect(subjects.length).toBeGreaterThan(0)
        for (const sub of subjects) {
          expect(sub.name.trim().length).toBeGreaterThan(0)
          expect(sub.rules.length).toBeGreaterThan(0)
          const ruleIds = sub.rules.map(r => r.id)
          expect(new Set(ruleIds).size, `duplicate rule in ${sub.id}`).toBe(ruleIds.length)

          for (const rule of sub.rules) {
            expect(rule.message.trim().length).toBeGreaterThan(0)
            if (rule.kind === 'pattern') {
              expect(() => new RegExp(rule.pattern!, 'gi'), rule.id).not.toThrow()
            }
            if (rule.kind === 'keyword') {
              expect(rule.keywords?.length ?? 0, rule.id).toBeGreaterThan(0)
            }
          }
        }
      }
    }
  })

  it('no regional pattern backtracks catastrophically on hostile input', () => {
    const hostile = [
      'א'.repeat(20_000),
      '1'.repeat(20_000),
      'ת.ז. ' + '1'.repeat(10_000),
      'בנק 12 ' + 'א'.repeat(10_000),
      'VAT: ' + 'A'.repeat(10_000),
      'סיסמה: ' + 'x'.repeat(10_000),
    ]
    for (const [name, pattern] of Object.entries(regionalPatterns)) {
      const start = performance.now()
      for (const text of hostile) new RegExp(pattern, 'gi').test(text)
      expect(performance.now() - start, name).toBeLessThan(250)
    }
  })

  it('produces valid subjects for every one of the 12 fields', () => {
    for (const field of ALL_FIELDS) {
      const subjects = composeOnboardingPolicy(baseInput({
        field,
        selectedPacks: ['pii', 'payments'],
      }))
      expect(subjects.length, field).toBe(2)
    }
  })
})

describe('composeOnboardingPolicy — regional patterns accuracy', () => {
  const cases: [keyof typeof regionalPatterns, string[], string[]][] = [
    ['ilTeudatZehut',
      ['ת.ז. 034829104', 'תעודת זהות: 123456782', 'ת״ז 012345678', 'Teudat Zehut: 034829104'],
      ['מספר הזמנה 123456789', 'תעודת זהות היא מסמך רשמי']],
    ['ilBankAccount',
      ['בנק 12 סניף 640 חשבון 482910', 'סניף 742, מספר חשבון: 1234567'],
      ['סניף תל אביב פתוח עד 17:00', 'בנק הפועלים פרסם דוח']],
    ['ilCompanyId',
      ['ח.פ. 514829301', 'ע.מ. 034829104', 'עוסק מורשה: 123456789'],
      ['ח.פ. נדרש לפתיחת חשבון']],
    ['ilCourtCase',
      ['ת״א 12345-01-25', 'בג"ץ 4821-11-24', 'סע"ש 30122-05-23'],
      ['תל אביב 2025']],
    ['hePassword',
      ['סיסמה: S3cure!99', 'קוד גישה=mySecret1'],
      ['שכחתי את הסיסמה שלי']],
    ['heDob',
      ['תאריך לידה: 14/03/1988', 'ת. לידה 1988-03-14'],
      ['תאריך לידה הוא שדה חובה']],
    ['hePassport',
      ['מספר דרכון: 12345678', 'דרכון: A1234567'],
      ['דרכון בתוקף לחצי שנה']],
    ['euVat',
      ['VAT: DE123456789', 'UID number: ATU12345678'],
      ['VAT rate is 19%']],
    ['ukNino',
      ['JX 12 34 56 C', 'AB123456D'],
      ['GB 12 34 56 C', 'ZZ 12 34 56 A']],
    ['ukSortCode',
      ['Sort code: 20-00-00', 'sort code 40-12-34'],
      ['sort the list by code']],
    ['ukNhsNumber',
      ['NHS number: 485 777 3456', 'NHS #: 485-777-3456'],
      ['NHS hospital trust']],
  ]

  for (const [name, positives, negatives] of cases) {
    it(name, () => {
      const re = () => new RegExp(regionalPatterns[name], 'gi')
      for (const p of positives) expect(re().test(p), `should match: ${p}`).toBe(true)
      for (const n of negatives) expect(re().test(n), `should NOT match: ${n}`).toBe(false)
    })
  }
})

describe('composeOnboardingPolicy — personalization, language & posture', () => {
  it('localizes subject names, messages, and keywords into Hebrew + optional English', () => {
    const heOnly = composeOnboardingPolicy(baseInput({
      language: 'he',
      alsoEnglish: false,
      region: 'il',
      field: 'finance',
      specialties: ['fin_cpa', 'fin_payroll'],
      selectedPacks: ['payments', 'pii', 'finance_hr', 'passwords'],
    }))

    const pii = heOnly.find(s => s.id === 'pii')!
    expect(pii.name).toContain('ת.ז.')
    expect(pii.rules.some(r => r.id === 'ilTeudatZehut')).toBe(true)
    expect(pii.rules.some(r => r.id === 'ssn')).toBe(false)

    const fin = heOnly.find(s => s.id === 'finance_hr')!
    const payrollRule = fin.rules.find(r => r.id === 'payroll')!
    expect(payrollRule.action).toBe('block') // upgraded by fin_payroll specialty
    expect(payrollRule.keywords).toContain('תלוש שכר')
    expect(payrollRule.keywords).not.toContain('payroll register')

    const heBilingual = composeOnboardingPolicy(baseInput({
      language: 'he',
      alsoEnglish: true,
      region: 'il',
      field: 'finance',
      specialties: ['fin_payroll'],
      selectedPacks: ['finance_hr'],
    }))
    const bilingualPayroll = heBilingual[0]!.rules.find(r => r.id === 'payroll')!
    expect(bilingualPayroll.keywords).toContain('תלוש שכר')
    expect(bilingualPayroll.keywords).toContain('payroll register')
  })

  it('respects posture, per-subject action overrides, and disabled subjects', () => {
    const strict = composeOnboardingPolicy(baseInput({
      posture: 'strict',
      selectedPacks: ['dev_secrets', 'code_infra', 'business'],
      disabledSubjects: ['business'],
      subjectActionOverrides: { code_infra: 'warn' },
    }))

    expect(strict.find(s => s.id === 'business')).toBeUndefined()
    expect(strict.find(s => s.id === 'dev_secrets')!.rules.every(r => r.action === 'block')).toBe(true)
    expect(strict.find(s => s.id === 'code_infra')!.rules.every(r => r.action === 'warn')).toBe(true)
  })

  it('creates a dedicated Organization & Custom Guardrails subject for custom terms', () => {
    const subjects = composeOnboardingPolicy(baseInput({
      selectedPacks: ['pii'],
      customTerms: ['Project Apollo', '  ', 'Project Apollo', 'VIP Client'],
    }))
    const custom = subjects.find(s => s.id === 'custom')!
    expect(custom).toBeDefined()
    expect(custom.rules[0]!.keywords).toEqual(['Project Apollo', 'VIP Client'])
  })

  it('builds a localized Basic Safety Net for skip-with-protection', () => {
    const heNet = composeSafetyNetPolicy('he')
    expect(heNet.length).toBe(2)
    expect(heNet[0]!.name).toContain('רשת ביטחון')
    expect(heNet[0]!.rules.some(r => r.id === 'hePassword')).toBe(true)
    expect(heNet[1]!.rules.some(r => r.id === 'cardNumber')).toBe(true)
  })
})
