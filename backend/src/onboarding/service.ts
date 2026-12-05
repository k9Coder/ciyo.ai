import { eq, and, or, desc, sql } from 'drizzle-orm'
import { db } from '../db/client.js'
import {
  tenants, subjects, rules, policies,
  policyTemplates, professionTemplateMap,
} from '../db/schema.js'
import { compilePolicy } from '../policy/compiler.js'
import { publishPolicy } from '../policy/service.js'
import { logger } from '../logger/index.js'
import {
  composeOnboardingPolicy,
  composeSafetyNetPolicy,
  type ComposedSubject,
  type GuidedOnboardingInput,
} from './catalog.js'
import { enrichOnboardingPolicy } from './llm-enrich.js'

interface TemplateSeedRule {
  kind: 'keyword' | 'pattern' | 'entropy' | 'score'
  keywords?: string[]
  pattern?: string
  action: 'warn' | 'block'
  message?: string
  reportLevel?: 'none' | 'minimal' | 'medium' | 'rich'
}

interface TemplateSubject {
  name: string
  description?: string
  rules: TemplateSeedRule[]
}

interface TemplateContent {
  subjects: TemplateSubject[]
}

export type ApplyTemplateResult =
  | { status: 'created'; policyId: string; subjectCount?: number; ruleCount?: number }
  | { status: 'already_existed'; policyId: string }
  | { status: 'no_policy'; wizardCompleted: true }

async function findExistingPolicyIfAny(tenantId: string): Promise<string | null> {
  const [existingSubject] = await db
    .select({ id: subjects.id })
    .from(subjects)
    .where(and(eq(subjects.tenantId, tenantId), eq(subjects.active, true)))
    .limit(1)

  if (!existingSubject) return null

  const [latestPolicy] = await db
    .select({ id: policies.id })
    .from(policies)
    .where(eq(policies.tenantId, tenantId))
    .orderBy(desc(policies.version))
    .limit(1)

  return latestPolicy?.id ?? ''
}

async function persistAndPublishSubjects(
  tenantId: string,
  subjectDefs: TemplateSubject[],
): Promise<{ policyId: string; subjectCount: number; ruleCount: number }> {
  let subjectCount = 0
  let ruleCount = 0

  for (const subjectDef of subjectDefs) {
    if (subjectDef.rules.length === 0) continue

    const [createdSubject] = await db
      .insert(subjects)
      .values({ tenantId, name: subjectDef.name, description: subjectDef.description ?? null })
      .returning()

    if (!createdSubject) continue
    subjectCount++

    for (const ruleDef of subjectDef.rules) {
      await db.insert(rules).values({
        tenantId,
        subjectId:   createdSubject.id,
        kind:        ruleDef.kind,
        keywords:    ruleDef.keywords ?? null,
        pattern:     ruleDef.pattern ?? null,
        action:      ruleDef.action,
        message:     ruleDef.message ?? null,
        reportLevel: ruleDef.reportLevel ?? 'none',
      })
      ruleCount++
    }
  }

  const policyDoc = await compilePolicy(tenantId)
  await publishPolicy(tenantId, policyDoc)

  const [newPolicy] = await db
    .select({ id: policies.id })
    .from(policies)
    .where(eq(policies.tenantId, tenantId))
    .orderBy(desc(policies.version))
    .limit(1)

  return { policyId: newPolicy?.id ?? '', subjectCount, ruleCount }
}

export async function applyTemplate(
  tenantId: string,
  profession: string,
  followUpAnswer: string,
): Promise<ApplyTemplateResult> {
  // 'other' profession: no template exists, mark wizard complete
  if (profession === 'other') {
    await db.update(tenants)
      .set({ profession, professionFollowUp: followUpAnswer || null, onboardingWizardCompleted: true })
      .where(eq(tenants.id, tenantId))
    return { status: 'no_policy', wizardCompleted: true }
  }

  // Find matching template: exact match preferred, wildcard '*' fallback
  const [mapRow] = await db
    .select({ templateId: professionTemplateMap.templateId })
    .from(professionTemplateMap)
    .where(
      and(
        eq(professionTemplateMap.profession, profession),
        or(
          eq(professionTemplateMap.followUpAnswer, followUpAnswer),
          eq(professionTemplateMap.followUpAnswer, '*'),
        ),
      )
    )
    .orderBy(sql`CASE WHEN ${professionTemplateMap.followUpAnswer} = ${followUpAnswer} THEN 0 ELSE 1 END`)
    .limit(1)

  if (!mapRow) {
    // No template: treat same as 'other'
    logger.info('No template found for profession/followUpAnswer', { tenantId, profession, followUpAnswer })
    await db.update(tenants)
      .set({ profession, professionFollowUp: followUpAnswer, onboardingWizardCompleted: true })
      .where(eq(tenants.id, tenantId))
    return { status: 'no_policy', wizardCompleted: true }
  }

  // Idempotency: if tenant already has active subjects, return existing policy
  const existingPolicyId = await findExistingPolicyIfAny(tenantId)
  if (existingPolicyId !== null) {
    await db.update(tenants)
      .set({ profession, professionFollowUp: followUpAnswer, onboardingWizardCompleted: true })
      .where(eq(tenants.id, tenantId))
    return { status: 'already_existed', policyId: existingPolicyId }
  }

  // Load template content
  const [template] = await db
    .select({ policyJson: policyTemplates.policyJson })
    .from(policyTemplates)
    .where(eq(policyTemplates.id, mapRow.templateId))

  if (!template) throw new Error(`Template ${mapRow.templateId} not found`)

  const content = template.policyJson as TemplateContent
  const { policyId, subjectCount, ruleCount } = await persistAndPublishSubjects(tenantId, content.subjects)

  // Mark wizard complete
  await db.update(tenants)
    .set({ profession, professionFollowUp: followUpAnswer, onboardingWizardCompleted: true })
    .where(eq(tenants.id, tenantId))

  return { status: 'created', policyId, subjectCount, ruleCount }
}

export async function applyGuidedOnboarding(
  tenantId: string,
  input: GuidedOnboardingInput,
): Promise<ApplyTemplateResult> {
  const profileSummary = JSON.stringify({
    language: input.language,
    alsoEnglish: input.alsoEnglish ?? (input.language !== 'en'),
    region: input.region,
    teamSize: input.teamSize,
    specialties: input.specialties,
    extraAnswer: input.extraAnswer ?? null,
    posture: input.posture,
    packs: input.selectedPacks,
  })

  // Idempotency: if tenant already has active subjects, return existing policy
  const existingPolicyId = await findExistingPolicyIfAny(tenantId)
  if (existingPolicyId !== null) {
    await db.update(tenants)
      .set({ profession: input.field, professionFollowUp: profileSummary, onboardingWizardCompleted: true })
      .where(eq(tenants.id, tenantId))
    return { status: 'already_existed', policyId: existingPolicyId }
  }

  const baseSubjects: ComposedSubject[] = composeOnboardingPolicy(input)
  const finalSubjects = await enrichOnboardingPolicy(baseSubjects, input)

  if (finalSubjects.length === 0) {
    await db.update(tenants)
      .set({ profession: input.field, professionFollowUp: profileSummary, onboardingWizardCompleted: true })
      .where(eq(tenants.id, tenantId))
    return { status: 'no_policy', wizardCompleted: true }
  }

  const { policyId, subjectCount, ruleCount } = await persistAndPublishSubjects(tenantId, finalSubjects)

  await db.update(tenants)
    .set({ profession: input.field, professionFollowUp: profileSummary, onboardingWizardCompleted: true })
    .where(eq(tenants.id, tenantId))

  return { status: 'created', policyId, subjectCount, ruleCount }
}

export async function completeWizardSkip(
  tenantId: string,
  opts?: { applySafetyNet?: boolean; language?: string },
): Promise<ApplyTemplateResult> {
  if (opts?.applySafetyNet) {
    const existingPolicyId = await findExistingPolicyIfAny(tenantId)
    if (existingPolicyId !== null) {
      await db.update(tenants)
        .set({ onboardingWizardCompleted: true })
        .where(eq(tenants.id, tenantId))
      return { status: 'already_existed', policyId: existingPolicyId }
    }

    const safetySubjects = composeSafetyNetPolicy(opts.language ?? 'en')
    const { policyId, subjectCount, ruleCount } = await persistAndPublishSubjects(tenantId, safetySubjects)

    await db.update(tenants)
      .set({ profession: 'safety_net', professionFollowUp: opts.language ?? 'en', onboardingWizardCompleted: true })
      .where(eq(tenants.id, tenantId))

    return { status: 'created', policyId, subjectCount, ruleCount }
  }

  await db.update(tenants)
    .set({ onboardingWizardCompleted: true })
    .where(eq(tenants.id, tenantId))

  return { status: 'no_policy', wizardCompleted: true }
}
