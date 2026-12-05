import { useState } from 'react'
import {
  COPY,
  getFieldOption,
  getLanguageOption,
  getRegionOption,
  isRtlLanguage,
  uiLang,
  type PreviewSubject,
  type WizardState,
} from './catalog'

interface LivePolicyPaneProps {
  state: WizardState
  subjects: PreviewSubject[]
}

export function LivePolicyPane({ state, subjects }: LivePolicyPaneProps) {
  const lang = uiLang(state.language)
  const tr = COPY[lang]
  const rtl = isRtlLanguage(state.language)
  const langObj = getLanguageOption(state.language)
  const region = getRegionOption(state.region)
  const field = getFieldOption(state.field)

  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const activeSubjects = subjects.filter(s => !s.disabled)
  let blockCount = 0
  let warnCount = 0
  for (const s of activeSubjects) {
    for (const r of s.rules) {
      if (r.action === 'block') blockCount++
      else warnCount++
    }
  }

  function toggleSubject(id: string) {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const alertSub = activeSubjects[0]
  const alertIsBlock = (alertSub?.action ?? 'block') === 'block'
  const alertTitle = lang === 'he'
    ? (alertIsBlock ? 'נחסם ע״י מדיניות Mykka' : 'אזהרת אבטחת מידע — Mykka')
    : (alertIsBlock ? 'Blocked by Mykka DLP' : 'Warning from Mykka DLP')
  const alertMsg = alertSub?.alert ?? (lang === 'he'
    ? 'זוהה מידע רגיש התואם למדיניות הארגון שלך.'
    : 'Sensitive information matching your organization policy was detected.')

  return (
    <aside
      dir={rtl ? 'rtl' : 'ltr'}
      aria-label={tr.rpTitle}
      style={{ display: 'flex', flexDirection: 'column', gap: 14, position: 'sticky', top: 20 }}
    >
      {/* Live Policy Blueprint Card */}
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--r)',
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', color: 'var(--muted)' }}>
              {tr.rpTitle}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
              {tr.rpSub}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexShrink: 0, fontFamily: 'var(--mono)', fontSize: 12 }}>
            <span style={{ padding: '3px 8px', borderRadius: 'var(--r-sm)', background: 'var(--block-fill)', color: 'var(--block)', fontWeight: 600 }}>
              {blockCount} {tr.blockLabel}
            </span>
            <span style={{ padding: '3px 8px', borderRadius: 'var(--r-sm)', background: 'var(--warn-fill)', color: 'var(--warn)', fontWeight: 600 }}>
              {warnCount} {tr.warnLabel}
            </span>
          </div>
        </div>

        {/* Context pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: 12 }}>
          <span style={{ padding: '2px 8px', borderRadius: 'var(--r-sm)', background: 'var(--fill)', color: 'var(--muted)' }}>
            {langObj.native}{state.language !== 'en' && state.alsoEnglish ? ' + EN' : ''}
          </span>
          <span style={{ padding: '2px 8px', borderRadius: 'var(--r-sm)', background: 'var(--fill)', color: 'var(--muted)' }}>
            {region.label[lang]}
          </span>
          <span style={{ padding: '2px 8px', borderRadius: 'var(--r-sm)', background: 'var(--fill)', color: 'var(--muted)' }}>
            {field.label[lang]}
          </span>
        </div>

        {/* Subjects list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 380, overflowY: 'auto' }}>
          {activeSubjects.length === 0 ? (
            <div style={{
              padding: '18px 12px', textAlign: 'center', fontSize: 13, color: 'var(--muted)',
              border: '1px dashed var(--line)', borderRadius: 'var(--r-sm)',
            }}>
              {tr.s5EmptyWarn}
            </div>
          ) : (
            activeSubjects.map((sub, idx) => {
              const isOpen = expanded[sub.id] ?? (idx === 0)
              return (
                <div
                  key={sub.id}
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                    borderRadius: 'var(--r-sm)',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleSubject(sub.id)}
                    style={{
                      width: '100%', background: 'transparent', border: 'none',
                      padding: '10px 12px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                      textAlign: rtl ? 'right' : 'left',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                        {isOpen ? '▾' : '▸'} {sub.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>
                        {sub.tag}
                      </div>
                    </div>
                    <span style={{
                      padding: '2px 7px', borderRadius: 'var(--r-sm)', fontSize: 11,
                      fontFamily: 'var(--mono)', fontWeight: 600, flexShrink: 0,
                      background: sub.action === 'block' ? 'var(--block-fill)' : 'var(--warn-fill)',
                      color: sub.action === 'block' ? 'var(--block)' : 'var(--warn)',
                    }}>
                      {sub.rules.length} · {sub.action === 'block' ? tr.blockLabel : tr.warnLabel}
                    </span>
                  </button>

                  {isOpen && (
                    <div style={{
                      borderTop: '1px solid var(--line)', padding: '8px 12px',
                      display: 'flex', flexDirection: 'column', gap: 6,
                    }}>
                      {sub.rules.map(r => (
                        <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: 12, color: 'var(--ink)', lineHeight: 1.35 }}>{r.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--mono)', marginTop: 1 }}>
                              {r.kind} · {r.sample}
                            </div>
                          </div>
                          <span style={{
                            padding: '1px 6px', borderRadius: 'var(--r-sm)', fontSize: 11,
                            fontFamily: 'var(--mono)', flexShrink: 0,
                            background: r.action === 'block' ? 'var(--block-fill)' : 'var(--warn-fill)',
                            color: r.action === 'block' ? 'var(--block)' : 'var(--warn)',
                          }}>
                            {r.action === 'block' ? tr.blockLabel : tr.warnLabel}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* Live Extension Alert Preview */}
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--r)',
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', color: 'var(--muted)' }}>
            {tr.alertHdr}
          </span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>ChatGPT · Claude · Gemini</span>
        </div>
        <div style={{
          background: 'var(--bg)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--r-sm)',
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontSize: 12, fontWeight: 700,
              color: alertIsBlock ? 'var(--block)' : 'var(--warn)',
            }}>
              {alertIsBlock ? '⛔' : '⚠️'} {alertTitle}
            </span>
            {alertSub && (
              <span style={{
                fontSize: 11, padding: '2px 6px', borderRadius: 'var(--r-sm)',
                background: alertIsBlock ? 'var(--block-fill)' : 'var(--warn-fill)',
                color: alertIsBlock ? 'var(--block)' : 'var(--warn)',
              }}>
                {alertSub.name}
              </span>
            )}
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.45 }}>
            {alertMsg}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 2 }}>
            <span style={{
              fontSize: 11, padding: '4px 10px', borderRadius: 'var(--r-btn)',
              border: '1px solid var(--line)', color: 'var(--muted)',
            }}>
              {tr.editPrompt}
            </span>
            {!alertIsBlock && (
              <span style={{
                fontSize: 11, padding: '4px 10px', borderRadius: 'var(--r-btn)',
                background: 'var(--fill)', border: '1px solid var(--line)', color: 'var(--ink)',
              }}>
                {tr.sendAnyway}
              </span>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}
