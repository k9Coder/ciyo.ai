import { describe, it, expect, vi, beforeEach } from 'vitest'
import { composeOnboardingPolicy, type GuidedOnboardingInput } from './catalog.js'

vi.mock('../assistant/llm/index.js', () => ({
  getLlmClient: vi.fn(),
}))

import { getLlmClient } from '../assistant/llm/index.js'
import { enrichOnboardingPolicy, needsLlmEnrichment } from './llm-enrich.js'

const baseInput: GuidedOnboardingInput = {
  language: 'en',
  alsoEnglish: true,
  region: 'us',
  teamSize: 'small',
  field: 'software',
  specialties: ['sw_cloud'],
  selectedPacks: ['dev_secrets'],
  posture: 'balanced',
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('needsLlmEnrichment', () => {
  it('returns false for hand-curated EN/HE without customNote or otherDescription', () => {
    expect(needsLlmEnrichment(baseInput)).toBe(false)
    expect(needsLlmEnrichment({ ...baseInput, language: 'he' })).toBe(false)
  })

  it('returns true when customNote, otherDescription, or non-EN/HE language is used', () => {
    expect(needsLlmEnrichment({ ...baseInput, customNote: 'Block partner commission rates' })).toBe(true)
    expect(needsLlmEnrichment({ ...baseInput, field: 'other', otherDescription: 'Architecture studio' })).toBe(true)
    expect(needsLlmEnrichment({ ...baseInput, language: 'es' })).toBe(true)
  })
})

describe('enrichOnboardingPolicy', () => {
  it('skips LLM call entirely when enrichment is not needed', async () => {
    const base = composeOnboardingPolicy(baseInput)
    const result = await enrichOnboardingPolicy(base, baseInput)
    expect(getLlmClient).not.toHaveBeenCalled()
    expect(result).toBe(base)
  })

  it('appends sanitized keyword rules from LLM and ignores non-keyword / pattern actions', async () => {
    const input: GuidedOnboardingInput = {
      ...baseInput,
      customNote: 'Block partner commission rates and internal roadmap',
    }
    const base = composeOnboardingPolicy(input)

    vi.mocked(getLlmClient).mockResolvedValue({
      chat: vi.fn().mockResolvedValue({
        reply: 'Added custom keywords.',
        actions: [
          // Must be ignored (LLM is never allowed to inject regex patterns)
          { op: 'create_rule', subjectId: 'custom', kind: 'pattern', pattern: '(a+)+$', action: 'block' },
          // Valid keyword rule
          {
            op: 'create_rule',
            subjectId: 'custom',
            kind: 'keyword',
            keywords: ['partner commission', 'partner commission', 'Q4 roadmap', 'x'],
            action: 'warn',
            message: 'Partner commission details cannot be shared.',
          },
        ],
      }),
    })

    const result = await enrichOnboardingPolicy(base, input)
    const custom = result.find(s => s.id === 'custom')!
    expect(custom).toBeDefined()
    expect(custom.rules).toHaveLength(1)
    expect(custom.rules[0]!.kind).toBe('keyword')
    // Deduplicated and drops 1-char keyword "x"
    expect(custom.rules[0]!.keywords).toEqual(['partner commission', 'Q4 roadmap'])
    expect(custom.rules[0]!.message).toBe('Partner commission details cannot be shared.')
  })

  it('translates subject names and messages for non-EN/HE languages', async () => {
    const input: GuidedOnboardingInput = { ...baseInput, language: 'es', region: 'eu' }
    const base = composeOnboardingPolicy(input)

    vi.mocked(getLlmClient).mockResolvedValue({
      chat: vi.fn().mockResolvedValue({
        reply: JSON.stringify({
          subjects: {
            dev_secrets: { name: 'Claves API y Secretos', description: 'Protege claves y tokens' },
          },
          messages: {
            openAiKey: 'No compartas claves de OpenAI con herramientas de IA.',
          },
        }),
        actions: [],
      }),
    })

    const result = await enrichOnboardingPolicy(base, input)
    const secrets = result.find(s => s.id === 'dev_secrets')!
    expect(secrets.name).toBe('Claves API y Secretos')
    expect(secrets.rules.find(r => r.id === 'openAiKey')!.message).toBe(
      'No compartas claves de OpenAI con herramientas de IA.',
    )
  })

  it('falls back cleanly to deterministic policy if LLM throws', async () => {
    const input: GuidedOnboardingInput = { ...baseInput, customNote: 'Protect my blueprints' }
    const base = composeOnboardingPolicy(input)

    vi.mocked(getLlmClient).mockRejectedValue(new Error('GROQ_API_KEY missing'))

    const result = await enrichOnboardingPolicy(base, input)
    expect(result).toEqual(base)
  })
})
