import { describe, it, expect, vi, beforeEach } from 'vitest'
import Fastify from 'fastify'

vi.mock('../auth/middleware.js', () => ({
  requireAdminTokenOrClerkAdmin: vi.fn(async (req: { tenant?: { id: string } }) => {
    req.tenant = { id: 'tenant-1' }
  }),
  invalidateTenantCache: vi.fn(),
}))

vi.mock('./service.js', () => ({
  applyTemplate: vi.fn(),
  applyGuidedOnboarding: vi.fn(),
  completeWizardSkip: vi.fn(),
}))

import { invalidateTenantCache } from '../auth/middleware.js'
import { applyGuidedOnboarding, completeWizardSkip } from './service.js'
import { onboardingRouter } from './router.js'

async function buildApp() {
  const app = Fastify()
  await app.register(onboardingRouter, { prefix: '/v1' })
  await app.ready()
  return app
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('onboardingRouter', () => {
  it('POST /v1/onboarding/apply-guided validates payload, calls service, and invalidates tenant cache', async () => {
    vi.mocked(applyGuidedOnboarding).mockResolvedValue({
      status: 'created',
      policyId: 'pol-123',
      subjectCount: 4,
      ruleCount: 22,
    })

    const app = await buildApp()
    const res = await app.inject({
      method: 'POST',
      url: '/v1/onboarding/apply-guided',
      payload: {
        language: 'he',
        alsoEnglish: true,
        region: 'il',
        teamSize: 'small',
        field: 'finance',
        specialties: ['fin_cpa', 'fin_payroll'],
        selectedPacks: ['payments', 'pii', 'finance_hr', 'passwords'],
        posture: 'balanced',
        customTerms: ['פרויקט אופק'],
      },
    })

    expect(res.statusCode).toBe(201)
    expect(res.json()).toEqual({
      policyId: 'pol-123',
      wizardCompleted: true,
      subjectCount: 4,
      ruleCount: 22,
    })
    expect(applyGuidedOnboarding).toHaveBeenCalledWith(
      'tenant-1',
      expect.objectContaining({
        language: 'he',
        region: 'il',
        field: 'finance',
      }),
    )
    expect(invalidateTenantCache).toHaveBeenCalledWith('tenant-1')
    await app.close()
  })

  it('POST /v1/onboarding/apply-guided rejects invalid field or pack with 400', async () => {
    const app = await buildApp()
    const res = await app.inject({
      method: 'POST',
      url: '/v1/onboarding/apply-guided',
      payload: { field: 'unknown_industry', selectedPacks: ['pii'] },
    })

    expect(res.statusCode).toBe(400)
    expect(applyGuidedOnboarding).not.toHaveBeenCalled()
    await app.close()
  })

  it('POST /v1/onboarding/skip forwards applySafetyNet option and invalidates tenant cache', async () => {
    vi.mocked(completeWizardSkip).mockResolvedValue({
      status: 'created',
      policyId: 'pol-safety',
      subjectCount: 2,
      ruleCount: 8,
    })

    const app = await buildApp()
    const res = await app.inject({
      method: 'POST',
      url: '/v1/onboarding/skip',
      payload: { applySafetyNet: true, language: 'he' },
    })

    expect(res.statusCode).toBe(201)
    expect(res.json()).toEqual({
      policyId: 'pol-safety',
      wizardCompleted: true,
      subjectCount: 2,
      ruleCount: 8,
    })
    expect(completeWizardSkip).toHaveBeenCalledWith('tenant-1', { applySafetyNet: true, language: 'he' })
    expect(invalidateTenantCache).toHaveBeenCalledWith('tenant-1')
    await app.close()
  })
})
