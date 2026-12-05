import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { requireAdminTokenOrClerkAdmin, invalidateTenantCache } from '../auth/middleware.js'
import { applyGuidedOnboarding, applyTemplate, completeWizardSkip } from './service.js'
import type { GuidedOnboardingInput } from './catalog.js'

const VALID_PROFESSIONS = new Set(['accountant', 'developer', 'legal', 'healthcare', 'other'])

const GuidedOnboardingSchema = z.object({
  language: z.string().trim().min(2).max(16).default('en'),
  alsoEnglish: z.boolean().optional(),
  region: z.enum(['il', 'us', 'eu', 'uk', 'global']).default('global'),
  teamSize: z.enum(['solo', 'small', 'company']).default('small'),
  field: z.enum([
    'software', 'finance', 'legal', 'healthcare', 'hr', 'sales',
    'real_estate', 'security', 'ecommerce', 'executive', 'education', 'other',
  ]),
  otherDescription: z.string().max(400).optional(),
  specialties: z.array(z.string().max(64)).max(20).default([]),
  extraAnswer: z.string().max(64).optional(),
  selectedPacks: z.array(z.enum([
    'dev_secrets', 'passwords', 'payments', 'pii', 'code_infra',
    'contracts', 'phi', 'finance_hr', 'business',
  ])).max(12).default([]),
  posture: z.enum(['balanced', 'strict', 'gentle']).default('balanced'),
  customTerms: z.array(z.string().max(80)).max(50).optional(),
  customNote: z.string().max(600).optional(),
  disabledSubjects: z.array(z.string().max(64)).max(20).optional(),
  subjectActionOverrides: z.record(z.enum(['warn', 'block'])).optional(),
})

const SkipSchema = z.object({
  applySafetyNet: z.boolean().optional(),
  language: z.string().trim().min(2).max(16).optional(),
}).optional()

export async function onboardingRouter(fastify: FastifyInstance): Promise<void> {
  fastify.post('/onboarding/apply-template', { preHandler: requireAdminTokenOrClerkAdmin }, async (req, reply) => {
    const body = req.body as { profession?: string; followUpAnswer?: string }
    const profession = body.profession?.trim().toLowerCase()
    const followUpAnswer = body.followUpAnswer?.trim().toLowerCase() ?? ''

    if (!profession || !VALID_PROFESSIONS.has(profession)) {
      return reply.status(400).send({ error: 'Invalid profession' })
    }

    const result = await applyTemplate(req.tenant.id, profession, followUpAnswer)
    // Both handlers flip onboardingWizardCompleted. Drop the auth middleware's
    // 30s tenant cache or GET /tenant keeps serving the old `false` and the
    // console bounces the user straight back into the wizard.
    invalidateTenantCache(req.tenant.id)

    if (result.status === 'created') {
      return reply.status(201).send({ policyId: result.policyId, wizardCompleted: true })
    }
    if (result.status === 'already_existed') {
      return reply.status(200).send({ policyId: result.policyId, wizardCompleted: true, alreadyExisted: true })
    }
    // no_policy (other, skip, no template found)
    return reply.status(200).send({ policyId: null, wizardCompleted: true })
  })

  fastify.post('/onboarding/apply-guided', { preHandler: requireAdminTokenOrClerkAdmin }, async (req, reply) => {
    const parsed = GuidedOnboardingSchema.safeParse(req.body)
    if (!parsed.success) {
      return reply.status(400).send({ error: 'Invalid onboarding payload', details: parsed.error.flatten() })
    }

    const input: GuidedOnboardingInput = parsed.data
    const result = await applyGuidedOnboarding(req.tenant.id, input)
    invalidateTenantCache(req.tenant.id)

    if (result.status === 'created') {
      return reply.status(201).send({
        policyId: result.policyId,
        wizardCompleted: true,
        subjectCount: result.subjectCount,
        ruleCount: result.ruleCount,
      })
    }
    if (result.status === 'already_existed') {
      return reply.status(200).send({ policyId: result.policyId, wizardCompleted: true, alreadyExisted: true })
    }
    return reply.status(200).send({ policyId: null, wizardCompleted: true })
  })

  fastify.post('/onboarding/skip', { preHandler: requireAdminTokenOrClerkAdmin }, async (req, reply) => {
    const parsed = SkipSchema.safeParse(req.body ?? {})
    const opts = parsed.success ? parsed.data : undefined
    const result = await completeWizardSkip(req.tenant.id, opts)
    invalidateTenantCache(req.tenant.id)

    if (result.status === 'created') {
      return reply.status(201).send({
        policyId: result.policyId,
        wizardCompleted: true,
        subjectCount: result.subjectCount,
        ruleCount: result.ruleCount,
      })
    }
    if (result.status === 'already_existed') {
      return reply.status(200).send({ policyId: result.policyId, wizardCompleted: true, alreadyExisted: true })
    }
    return reply.status(200).send({ policyId: null, wizardCompleted: true })
  })
}
