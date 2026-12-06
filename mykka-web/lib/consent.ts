'use client'

import { useSyncExternalStore } from 'react'

export const CONSENT_STORAGE_KEY = 'mykka-cookie-consent'
export const CONSENT_CHANGE_EVENT = 'mykka-consent-change'

export type ConsentDecision = 'accepted' | 'declined'
export type ConsentState = ConsentDecision | 'unset' | 'loading'

export function readStoredConsent(): ConsentDecision | 'unset' {
  if (typeof window === 'undefined') return 'unset'
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (raw === 'accepted' || raw === 'declined') return raw
    return 'unset'
  } catch {
    return 'unset'
  }
}

export function setConsentDecision(decision: ConsentDecision): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, decision)
  } catch {
    // Storage blocked — still notify listeners for this session.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: decision }))
}

export function clearConsentDecision(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY)
  } catch {
    // Ignore storage errors.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: 'unset' }))
}

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_STORAGE_KEY || e.key === null) callback()
  }
  window.addEventListener(CONSENT_CHANGE_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}

export function useCookieConsent(): ConsentState {
  return useSyncExternalStore<ConsentState>(subscribe, readStoredConsent, () => 'loading')
}
