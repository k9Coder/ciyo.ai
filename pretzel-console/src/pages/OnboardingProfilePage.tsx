import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../api'
import { PageLoader } from '../components/ui/Spinner'
import { PretzelLogo } from '../components/layout/PretzelLogo'
import { useWireAuthToken } from '../hooks/useWireAuthToken'
import { useTenant } from '../hooks/useTenant'
import type {
  GuidedOnboardingPayload,
  OnboardingFieldSlug,
  OnboardingPackId,
  OnboardingPosture,
  OnboardingRegion,
  OnboardingTeamSize,
} from '../types'
import {
  COPY,
  DATA_PACKS,
  FIELDS,
  LANGUAGES,
  POSTURES,
  REGIONS,
  TEAM_SIZES,
  buildLivePreview,
  computePacksForField,
  createInitialWizardState,
  getFieldOption,
  getLanguageOption,
  getRegionOption,
  isRtlLanguage,
  uiLang,
  type WizardState,
} from './onboarding/catalog'
import { LivePolicyPane } from './onboarding/LivePolicyPane'

function FullPageLoader({ label }: { label: string }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <PageLoader label={label} />
    </div>
  )
}

const TOTAL_STEPS = 6

export function OnboardingProfilePage() {
  const { isLoaded, isSignedIn } = useWireAuthToken()
  const navigate = useNavigate()
  const qc = useQueryClient()
  // This route sits outside RequireAuth/TenantBootstrap, so a typed-in URL
  // reaches it directly — it must gate itself (see the early returns below).
  const tenant = useTenant(isLoaded && isSignedIn === true)

  const [step, setStep] = useState(0)
  const [state, setState] = useState<WizardState>(() => createInitialWizardState())
  const [termDraft, setTermDraft] = useState('')
  const [showOtherPacks, setShowOtherPacks] = useState(false)
  const [showSkipPrompt, setShowSkipPrompt] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const previewSubjects = useMemo(() => buildLivePreview(state), [state])
  const activeRuleCount = useMemo(
    () => previewSubjects.filter(s => !s.disabled).reduce((sum, s) => sum + s.rules.length, 0),
    [previewSubjects],
  )

  // Await the tenant refetch BEFORE navigating (refetchType: 'all' because
  // TenantBootstrap unmounted after redirecting here so ['tenant'] has no
  // active observers). Closing this race prevents looping back to onboarding.
  const applyGuided = useMutation({
    mutationFn: (payload: GuidedOnboardingPayload) => api.onboarding.applyGuided(payload),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['tenant'], refetchType: 'all' })
      navigate('/dashboard', { replace: true })
    },
    onError: (e: Error) => setApiError(e.message),
  })

  const skip = useMutation({
    mutationFn: (opts?: { applySafetyNet?: boolean; language?: string }) => api.onboarding.skip(opts),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ['tenant'], refetchType: 'all' })
      navigate('/dashboard', { replace: true })
    },
    onError: (e: Error) => setApiError(e.message),
  })

  // ── Route & Auth Guards (preserved verbatim from prior wizard) ────────────
  if (!isLoaded) return <FullPageLoader label="Loading" />
  if (!isSignedIn) return <Navigate to="/login" replace />
  if (tenant.isLoading) return <FullPageLoader label="Loading organization" />
  if (tenant.isError) return <Navigate to="/" replace />
  if (tenant.data?.onboardingWizardCompleted) return <Navigate to="/dashboard" replace />

  const lang = uiLang(state.language)
  const tr = COPY[lang]
  const rtl = isRtlLanguage(state.language)
  const fieldObj = getFieldOption(state.field)
  const regionObj = getRegionOption(state.region)
  const busy = applyGuided.isPending || skip.isPending

  // ── State updaters ────────────────────────────────────────────────────────
  function selectLanguage(code: string) {
    const langObj = getLanguageOption(code)
    setState(prev => ({
      ...prev,
      language: langObj.code,
      region: langObj.defaultRegion,
    }))
  }

  function selectRegion(code: OnboardingRegion) {
    setState(prev => ({ ...prev, region: code }))
  }

  function selectTeamSize(teamSize: OnboardingTeamSize) {
    setState(prev => ({ ...prev, teamSize }))
  }

  function selectField(slug: OnboardingFieldSlug) {
    const f = getFieldOption(slug)
    const specialties = [...f.deepDive.defaultSpecialties]
    const extraAnswer = f.deepDive.extraQuestion.defaultAnswer
    setShowOtherPacks(false)
    setState(prev => ({
      ...prev,
      field: slug,
      specialties,
      extraAnswer,
      selectedPacks: computePacksForField(slug, specialties, extraAnswer),
      disabledSubjects: [],
      subjectActionOverrides: {},
    }))
  }

  function toggleSpecialty(id: string) {
    setState(prev => {
      const next = prev.specialties.includes(id)
        ? prev.specialties.filter(x => x !== id)
        : [...prev.specialties, id]
      return {
        ...prev,
        specialties: next,
        selectedPacks: computePacksForField(prev.field, next, prev.extraAnswer),
      }
    })
  }

  function selectExtraAnswer(id: string) {
    setState(prev => ({
      ...prev,
      extraAnswer: id,
      selectedPacks: computePacksForField(prev.field, prev.specialties, id),
    }))
  }

  function selectPosture(posture: OnboardingPosture) {
    setState(prev => ({
      ...prev,
      posture,
      subjectActionOverrides: {},
    }))
  }

  function togglePack(packId: OnboardingPackId) {
    setState(prev => {
      const next = prev.selectedPacks.includes(packId)
        ? prev.selectedPacks.filter(p => p !== packId)
        : [...prev.selectedPacks, packId]
      return { ...prev, selectedPacks: next }
    })
  }

  function addCustomTerm() {
    const v = termDraft.trim()
    if (!v) return
    setState(prev => (
      prev.customTerms.includes(v)
        ? prev
        : { ...prev, customTerms: [...prev.customTerms, v] }
    ))
    setTermDraft('')
  }

  function removeCustomTerm(term: string) {
    setState(prev => ({ ...prev, customTerms: prev.customTerms.filter(t => t !== term) }))
  }

  function toggleReviewSubject(id: string) {
    setState(prev => {
      const next = prev.disabledSubjects.includes(id)
        ? prev.disabledSubjects.filter(x => x !== id)
        : [...prev.disabledSubjects, id]
      return { ...prev, disabledSubjects: next }
    })
  }

  function flipSubjectAction(id: string, current: 'warn' | 'block') {
    setState(prev => ({
      ...prev,
      subjectActionOverrides: {
        ...prev.subjectActionOverrides,
        [id]: current === 'block' ? 'warn' : 'block',
      },
    }))
  }

  function handleActivate() {
    setApiError(null)
    const payload: GuidedOnboardingPayload = {
      language: state.language,
      alsoEnglish: state.language === 'en' ? true : state.alsoEnglish,
      region: state.region,
      teamSize: state.teamSize,
      field: state.field,
      otherDescription: state.field === 'other' && state.otherDescription.trim() ? state.otherDescription.trim() : undefined,
      specialties: state.specialties,
      extraAnswer: state.extraAnswer,
      selectedPacks: state.selectedPacks,
      posture: state.posture,
      customTerms: state.customTerms.length > 0 ? state.customTerms : undefined,
      customNote: state.customNote.trim() ? state.customNote.trim() : undefined,
      disabledSubjects: state.disabledSubjects.length > 0 ? state.disabledSubjects : undefined,
      subjectActionOverrides: Object.keys(state.subjectActionOverrides).length > 0 ? state.subjectActionOverrides : undefined,
    }
    applyGuided.mutate(payload)
  }

  function handleSkipWithSafetyNet() {
    setApiError(null)
    skip.mutate({ applySafetyNet: true, language: state.language })
  }

  function handleSkipEmpty() {
    setApiError(null)
    skip.mutate(undefined)
  }

  const cardBtnStyle = (selected: boolean): React.CSSProperties => ({
    textAlign: rtl ? 'right' : 'left',
    padding: '11px 13px',
    borderRadius: 'var(--r-sm)',
    border: selected ? '1px solid var(--brand)' : '1px solid var(--line)',
    background: selected ? 'var(--brand-soft)' : 'var(--bg)',
    cursor: 'pointer',
    width: '100%',
    transition: 'border-color 0.15s ease, background 0.15s ease',
  })

  // Step 3 (index 3) packs filtered strictly to the chosen field's relevantPacks
  const relevantPackList = fieldObj.relevantPacks
    .map(id => DATA_PACKS.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
  const otherPackList = DATA_PACKS.filter(p => !fieldObj.relevantPacks.includes(p.id))

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '24px 16px 40px' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>

        {/* Top Header */}
        <div
          dir={rtl ? 'rtl' : 'ltr'}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 14, marginBottom: 22,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <PretzelLogo size={36} />
            <div>
              <h1 style={{ margin: 0, fontSize: 19, fontWeight: 700, color: 'var(--ink)' }}>
                {tr.pageTitle}
              </h1>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>
                {tr.pageSub}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              display: 'inline-flex', borderRadius: 'var(--r-sm)',
              border: '1px solid var(--line)', background: 'var(--surface)', padding: 2,
            }}>
              {(['en', 'he'] as const).map(code => (
                <button
                  key={code}
                  type="button"
                  onClick={() => selectLanguage(code)}
                  style={{
                    border: 'none', borderRadius: 'var(--r-sm)', padding: '4px 10px',
                    fontSize: 12, fontWeight: state.language === code ? 600 : 400, cursor: 'pointer',
                    background: state.language === code ? 'var(--btn-bg)' : 'transparent',
                    color: state.language === code ? 'var(--btn-fg)' : 'var(--muted)',
                  }}
                >
                  {code === 'en' ? 'EN' : 'עברית'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Split Pane: Form on Left, Live Generated Policy on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] gap-5 items-start" dir="ltr">

          {/* LEFT PANE: Questionnaire */}
          <div
            dir={rtl ? 'rtl' : 'ltr'}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--line)',
              borderRadius: 'var(--r)',
              overflow: 'hidden',
            }}
          >
            {/* Stepper Bar */}
            <div style={{
              padding: '14px 20px', borderBottom: '1px solid var(--line)',
              background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 10,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    fontSize: 12, fontFamily: 'var(--mono)', fontWeight: 600,
                    padding: '2px 8px', borderRadius: 'var(--r-sm)',
                    background: 'var(--brand-soft)', color: 'var(--brand)',
                  }}>
                    {tr.stepOf(step + 1, TOTAL_STEPS)}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{tr.estTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSkipPrompt(v => !v)}
                  disabled={busy}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: 12, color: 'var(--muted)', padding: 0,
                  }}
                >
                  {tr.skip}
                </button>
              </div>

              <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
                {tr.steps.map((label, idx) => {
                  const active = idx === step
                  const done = idx < step
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => { setShowSkipPrompt(false); setStep(idx) }}
                      style={{
                        border: active ? 'none' : '1px solid var(--line)',
                        borderRadius: 'var(--r-sm)',
                        padding: '4px 10px',
                        fontSize: 12,
                        whiteSpace: 'nowrap',
                        cursor: 'pointer',
                        fontWeight: active ? 600 : 500,
                        background: active ? 'var(--btn-bg)' : done ? 'var(--brand-soft)' : 'var(--surface)',
                        color: active ? 'var(--btn-fg)' : done ? 'var(--brand)' : 'var(--muted)',
                      }}
                    >
                      {done ? '✓ ' : ''}{idx + 1}. {label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Inline Skip Confirmation Panel */}
            {showSkipPrompt && (
              <div style={{
                padding: '14px 20px', borderBottom: '1px solid var(--line)',
                background: 'var(--fill)', display: 'flex', flexDirection: 'column', gap: 10,
              }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{tr.skipTitle}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.45 }}>{tr.skipBody}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSkipWithSafetyNet}
                    style={{
                      padding: '8px 14px', borderRadius: 'var(--r-btn)', border: 'none',
                      background: 'var(--btn-bg)', color: 'var(--btn-fg)',
                      fontSize: 13, fontWeight: 600, cursor: 'pointer', opacity: busy ? 0.6 : 1,
                    }}
                  >
                    {tr.skipSafetyNet}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSkipEmpty}
                    style={{
                      padding: '8px 14px', borderRadius: 'var(--r-btn)',
                      border: '1px solid var(--line)', background: 'transparent',
                      color: 'var(--muted)', fontSize: 13, cursor: 'pointer', opacity: busy ? 0.6 : 1,
                    }}
                  >
                    {tr.skipEmpty}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setShowSkipPrompt(false)}
                    style={{
                      padding: '8px 10px', borderRadius: 'var(--r-btn)', border: 'none',
                      background: 'transparent', color: 'var(--muted)', fontSize: 13, cursor: 'pointer',
                    }}
                  >
                    {tr.skipCancel}
                  </button>
                </div>
              </div>
            )}

            {/* Step Body */}
            <div style={{ padding: '22px 22px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>

              {/* STEP 0: Language & Region */}
              {step === 0 && (
                <>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>{tr.s0Title}</h2>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)', lineHeight: 1.45 }}>{tr.s0Sub}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{tr.s0LangLabel}</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {LANGUAGES.map(l => (
                        <button
                          key={l.code}
                          type="button"
                          onClick={() => selectLanguage(l.code)}
                          style={cardBtnStyle(state.language === l.code)}
                        >
                          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{l.native}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{l.en}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {state.language !== 'en' && (
                    <label style={{
                      display: 'flex', alignItems: 'flex-start', gap: 10, padding: '11px 13px',
                      borderRadius: 'var(--r-sm)', border: '1px solid var(--line)', background: 'var(--bg)',
                      cursor: 'pointer',
                    }}>
                      <input
                        type="checkbox"
                        checked={state.alsoEnglish}
                        onChange={e => setState(prev => ({ ...prev, alsoEnglish: e.target.checked }))}
                        style={{ marginTop: 3, accentColor: 'var(--brand)' }}
                      />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{tr.s0AlsoEnTitle}</div>
                        <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{tr.s0AlsoEnSub}</div>
                      </div>
                    </label>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{tr.s0RegionLabel}</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {REGIONS.map(r => (
                        <button
                          key={r.code}
                          type="button"
                          onClick={() => selectRegion(r.code)}
                          style={cardBtnStyle(state.region === r.code)}
                        >
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{r.label[lang]}</div>
                        </button>
                      ))}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                      {tr.s0RegionalIds}{' '}
                      <span style={{ color: 'var(--ink)' }}>{regionObj.idSummary[lang].join(' · ')}</span>
                    </div>
                  </div>
                </>
              )}

              {/* STEP 1: Field & Team Size */}
              {step === 1 && (
                <>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>{tr.s1Title}</h2>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)', lineHeight: 1.45 }}>{tr.s1Sub}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{tr.s1TeamLabel}</div>
                    <div className="grid grid-cols-3 gap-2">
                      {TEAM_SIZES.map(ts => (
                        <button
                          key={ts.slug}
                          type="button"
                          onClick={() => selectTeamSize(ts.slug)}
                          style={cardBtnStyle(state.teamSize === ts.slug)}
                        >
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{ts.label[lang]}</div>
                          <div className="hidden sm:block" style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                            {ts.desc[lang]}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{tr.s1FieldLabel}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {FIELDS.map(f => (
                        <button
                          key={f.slug}
                          type="button"
                          onClick={() => selectField(f.slug)}
                          style={cardBtnStyle(state.field === f.slug)}
                        >
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{f.label[lang]}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{f.desc[lang]}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {state.field === 'other' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <label htmlFor="other-field-desc" style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                        {tr.s1OtherLabel}
                      </label>
                      <input
                        id="other-field-desc"
                        type="text"
                        value={state.otherDescription}
                        onChange={e => setState(prev => ({ ...prev, otherDescription: e.target.value }))}
                        placeholder={tr.s1OtherPh}
                        style={{
                          width: '100%', padding: '10px 12px', borderRadius: 'var(--r-sm)',
                          border: '1px solid var(--line)', background: 'var(--bg)',
                          color: 'var(--ink)', fontSize: 13, boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  )}
                </>
              )}

              {/* STEP 2: Dynamic Field Deep-Dive */}
              {step === 2 && (
                <>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>
                      {tr.s2Title(fieldObj.label[lang])}
                    </h2>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)', lineHeight: 1.45 }}>{tr.s2Sub}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{tr.s2MultiLabel}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {fieldObj.deepDive.specialties.map(sp => {
                        const checked = state.specialties.includes(sp.id)
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => toggleSpecialty(sp.id)}
                            style={{ ...cardBtnStyle(checked), display: 'flex', alignItems: 'flex-start', gap: 10 }}
                          >
                            <span style={{
                              width: 18, height: 18, borderRadius: 4, flexShrink: 0, marginTop: 1,
                              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12,
                              border: checked ? '1px solid var(--brand)' : '1px solid var(--line)',
                              background: checked ? 'var(--brand)' : 'transparent',
                              color: checked ? 'var(--btn-fg)' : 'transparent',
                            }}>
                              ✓
                            </span>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{sp.label[lang]}</div>
                              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{sp.desc[lang]}</div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div style={{
                    borderTop: '1px solid var(--line)', paddingTop: 14,
                    display: 'flex', flexDirection: 'column', gap: 8,
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                      {fieldObj.deepDive.extraQuestion.prompt[lang]}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {fieldObj.deepDive.extraQuestion.options.map(opt => {
                        const selected = state.extraAnswer === opt.id
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => selectExtraAnswer(opt.id)}
                            style={{ ...cardBtnStyle(selected), display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}
                          >
                            <span style={{ fontSize: 13, color: 'var(--ink)' }}>{opt.label[lang]}</span>
                            <span style={{
                              width: 16, height: 16, borderRadius: '50%', flexShrink: 0,
                              border: selected ? '2px solid var(--brand)' : '1px solid var(--line)',
                              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {selected && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--brand)' }} />}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* STEP 3: Strictness & Field-Filtered Data Categories */}
              {step === 3 && (
                <>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>{tr.s3Title}</h2>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)', lineHeight: 1.45 }}>{tr.s3Sub}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{tr.s3PostureLabel}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {POSTURES.map(p => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => selectPosture(p.id)}
                          style={cardBtnStyle(state.posture === p.id)}
                        >
                          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{p.label[lang]}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4, lineHeight: 1.4 }}>
                            {p.desc[lang]}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{
                    borderTop: '1px solid var(--line)', paddingTop: 14,
                    display: 'flex', flexDirection: 'column', gap: 10,
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                      {tr.s3PacksLabel(fieldObj.label[lang])}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {relevantPackList.map(pack => {
                        const checked = state.selectedPacks.includes(pack.id)
                        return (
                          <button
                            key={pack.id}
                            type="button"
                            onClick={() => togglePack(pack.id)}
                            style={{ ...cardBtnStyle(checked), display: 'flex', alignItems: 'flex-start', gap: 9 }}
                          >
                            <span style={{
                              width: 17, height: 17, borderRadius: 4, flexShrink: 0, marginTop: 1,
                              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
                              border: checked ? '1px solid var(--brand)' : '1px solid var(--line)',
                              background: checked ? 'var(--brand)' : 'transparent',
                              color: checked ? 'var(--btn-fg)' : 'transparent',
                            }}>
                              ✓
                            </span>
                            <div>
                              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{pack.name[lang]}</div>
                              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2, lineHeight: 1.35 }}>
                                {pack.desc[lang]}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>

                    {otherPackList.length > 0 && (
                      <div>
                        <button
                          type="button"
                          onClick={() => setShowOtherPacks(v => !v)}
                          style={{
                            background: 'none', border: 'none', padding: '4px 0', cursor: 'pointer',
                            fontSize: 12, color: 'var(--muted)', fontWeight: 500,
                          }}
                        >
                          {showOtherPacks ? tr.s3HideMore : tr.s3MorePacks(otherPackList.length)}
                        </button>
                        {showOtherPacks && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                            {otherPackList.map(pack => {
                              const checked = state.selectedPacks.includes(pack.id)
                              return (
                                <button
                                  key={pack.id}
                                  type="button"
                                  onClick={() => togglePack(pack.id)}
                                  style={{ ...cardBtnStyle(checked), display: 'flex', alignItems: 'flex-start', gap: 9 }}
                                >
                                  <span style={{
                                    width: 17, height: 17, borderRadius: 4, flexShrink: 0, marginTop: 1,
                                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
                                    border: checked ? '1px solid var(--brand)' : '1px solid var(--line)',
                                    background: checked ? 'var(--brand)' : 'transparent',
                                    color: checked ? 'var(--btn-fg)' : 'transparent',
                                  }}>
                                    ✓
                                  </span>
                                  <div>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{pack.name[lang]}</div>
                                    <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2, lineHeight: 1.35 }}>
                                      {pack.desc[lang]}
                                    </div>
                                  </div>
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* STEP 4: Optional Organization Personalization */}
              {step === 4 && (
                <>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>{tr.s4Title}</h2>
                      <span style={{
                        fontSize: 11, padding: '2px 8px', borderRadius: 'var(--r-sm)',
                        background: 'var(--fill)', color: 'var(--muted)',
                      }}>
                        {tr.s4Badge}
                      </span>
                    </div>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)', lineHeight: 1.45 }}>{tr.s4Sub}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label htmlFor="org-term-input" style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                      {tr.s4TermsLabel}
                    </label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input
                        id="org-term-input"
                        type="text"
                        value={termDraft}
                        onChange={e => setTermDraft(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCustomTerm() } }}
                        placeholder={tr.s4TermPh}
                        style={{
                          flex: 1, padding: '9px 12px', borderRadius: 'var(--r-sm)',
                          border: '1px solid var(--line)', background: 'var(--bg)',
                          color: 'var(--ink)', fontSize: 13,
                        }}
                      />
                      <button
                        type="button"
                        onClick={addCustomTerm}
                        style={{
                          padding: '9px 14px', borderRadius: 'var(--r-sm)',
                          border: '1px solid var(--line)', background: 'var(--fill)',
                          color: 'var(--ink)', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                        }}
                      >
                        {tr.s4Add}
                      </button>
                    </div>
                    {state.customTerms.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {state.customTerms.map(term => (
                          <span
                            key={term}
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 6,
                              padding: '4px 10px', borderRadius: 999,
                              background: 'var(--brand-soft)', color: 'var(--brand)', fontSize: 12, fontWeight: 500,
                            }}
                          >
                            <span>{term}</span>
                            <button
                              type="button"
                              aria-label={`Remove ${term}`}
                              onClick={() => removeCustomTerm(term)}
                              style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0, fontSize: 12 }}
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label htmlFor="custom-note-input" style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                      {tr.s4NoteLabel}
                    </label>
                    <textarea
                      id="custom-note-input"
                      rows={3}
                      value={state.customNote}
                      onChange={e => setState(prev => ({ ...prev, customNote: e.target.value }))}
                      placeholder={tr.s4NotePh}
                      style={{
                        width: '100%', padding: '10px 12px', borderRadius: 'var(--r-sm)',
                        border: '1px solid var(--line)', background: 'var(--bg)',
                        color: 'var(--ink)', fontSize: 13, resize: 'vertical', boxSizing: 'border-box',
                      }}
                    />
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{tr.s4NoteHint}</div>
                  </div>
                </>
              )}

              {/* STEP 5: Final Review & Activate */}
              {step === 5 && (
                <>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'var(--ink)' }}>{tr.s5Title}</h2>
                    <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)', lineHeight: 1.45 }}>{tr.s5Sub}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {previewSubjects.map(sub => (
                      <div
                        key={sub.id}
                        style={{
                          padding: '11px 13px', borderRadius: 'var(--r-sm)',
                          border: '1px solid var(--line)', background: 'var(--bg)',
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                          opacity: sub.disabled ? 0.5 : 1,
                        }}
                      >
                        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', flex: 1 }}>
                          <input
                            type="checkbox"
                            checked={!sub.disabled}
                            onChange={() => toggleReviewSubject(sub.id)}
                            style={{ marginTop: 3, accentColor: 'var(--brand)' }}
                          />
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>{sub.name}</div>
                            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                              {sub.rules.length} {tr.rulesWord} · {sub.tag}
                            </div>
                          </div>
                        </label>
                        <button
                          type="button"
                          disabled={sub.disabled}
                          onClick={() => flipSubjectAction(sub.id, sub.action)}
                          style={{
                            border: 'none', borderRadius: 'var(--r-sm)', padding: '5px 10px',
                            fontSize: 12, fontFamily: 'var(--mono)', fontWeight: 600,
                            cursor: sub.disabled ? 'not-allowed' : 'pointer', flexShrink: 0,
                            background: sub.action === 'block' ? 'var(--block-fill)' : 'var(--warn-fill)',
                            color: sub.action === 'block' ? 'var(--block)' : 'var(--warn)',
                          }}
                        >
                          {sub.action === 'block' ? tr.blockLabel : tr.warnLabel} ⇄
                        </button>
                      </div>
                    ))}
                  </div>

                  {apiError && (
                    <div style={{
                      background: 'var(--block-fill)', borderRadius: 'var(--r-sm)',
                      padding: '10px 12px', fontSize: 13, color: 'var(--block)',
                    }}>
                      {apiError}{' '}
                      <button
                        type="button"
                        onClick={handleActivate}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--block)', fontWeight: 700, padding: 0 }}
                      >
                        {tr.tryAgain}
                      </button>
                    </div>
                  )}

                  {busy && (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '6px 0' }}>
                      <PageLoader label={tr.activating} />
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Navigation */}
            <div style={{
              padding: '14px 20px', borderTop: '1px solid var(--line)', background: 'var(--bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
            }}>
              <button
                type="button"
                disabled={step === 0 || busy}
                onClick={() => setStep(s => Math.max(0, s - 1))}
                style={{
                  padding: '9px 15px', borderRadius: 'var(--r-btn)',
                  border: '1px solid var(--line)', background: 'transparent',
                  color: 'var(--muted)', fontSize: 13, fontWeight: 500,
                  cursor: step === 0 || busy ? 'not-allowed' : 'pointer',
                  opacity: step === 0 || busy ? 0.45 : 1,
                }}
              >
                {tr.back}
              </button>

              {step < TOTAL_STEPS - 1 ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setStep(s => Math.min(TOTAL_STEPS - 1, s + 1))}
                  style={{
                    padding: '9px 20px', borderRadius: 'var(--r-btn)', border: 'none',
                    background: 'var(--btn-bg)', color: 'var(--btn-fg)',
                    fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  }}
                >
                  {step === TOTAL_STEPS - 2 ? tr.toReview : tr.next}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy || activeRuleCount === 0}
                  onClick={handleActivate}
                  style={{
                    padding: '9px 22px', borderRadius: 'var(--r-btn)', border: 'none',
                    background: 'var(--btn-bg)', color: 'var(--btn-fg)',
                    fontSize: 14, fontWeight: 600,
                    cursor: busy || activeRuleCount === 0 ? 'not-allowed' : 'pointer',
                    opacity: busy || activeRuleCount === 0 ? 0.55 : 1,
                  }}
                >
                  {busy ? tr.activating : tr.activate(activeRuleCount)}
                </button>
              )}
            </div>
          </div>

          {/* RIGHT PANE: Live Generated Policy & Extension Preview */}
          <LivePolicyPane state={state} subjects={previewSubjects} />
        </div>
      </div>
    </div>
  )
}
