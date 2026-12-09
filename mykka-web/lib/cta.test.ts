import { describe, expect, it } from 'vitest'
import { NORA_CONTACT, NORA_LIVE, NORA_URL } from './config'
import { noraCta } from './cta'

describe('noraCta', () => {
  it('points at the Nora app when live, and at email until then', () => {
    expect(noraCta().href).toBe(NORA_LIVE ? NORA_URL : NORA_CONTACT)
  })

  it('never links to a bare path on this site', () => {
    expect(noraCta().href).toMatch(/^(https:\/\/|mailto:)/)
  })
})
