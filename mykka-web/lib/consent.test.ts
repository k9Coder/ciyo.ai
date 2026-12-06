// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import {
  CONSENT_STORAGE_KEY,
  clearConsentDecision,
  readStoredConsent,
  setConsentDecision,
} from './consent'

describe('consent storage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('defaults to unset when no preference is stored', () => {
    expect(readStoredConsent()).toBe('unset')
  })

  it('persists accepted and declined choices', () => {
    setConsentDecision('accepted')
    expect(readStoredConsent()).toBe('accepted')

    setConsentDecision('declined')
    expect(readStoredConsent()).toBe('declined')
  })

  it('ignores unexpected storage values and supports clearing', () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, 'maybe')
    expect(readStoredConsent()).toBe('unset')

    setConsentDecision('accepted')
    clearConsentDecision()
    expect(readStoredConsent()).toBe('unset')
  })
})
