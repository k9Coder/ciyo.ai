import { describe, expect, it } from 'vitest'
import { NORA_CONTACT, NORA_LIVE, NORA_URL, NORA_WHATSAPP_NUMBER } from './config'
import { noraCta, noraPlanHref, noraWhatsappHref } from './cta'

describe('noraCta', () => {
  it('points at the Nora app when live, and at WhatsApp chat until then', () => {
    const en = noraCta('en')
    const he = noraCta('he')
    if (NORA_LIVE) {
      expect(en.href).toBe(NORA_URL)
      expect(he.href).toBe(NORA_URL)
    } else {
      expect(en.href).toMatch(new RegExp(`^https://wa\\.me/${NORA_WHATSAPP_NUMBER}\\?text=`))
      expect(he.href).toMatch(new RegExp(`^https://wa\\.me/${NORA_WHATSAPP_NUMBER}\\?text=`))
      expect(decodeURIComponent(en.href)).toContain('Nora')
      expect(decodeURIComponent(he.href)).toContain('נורה')
    }
  })

  it('builds localized WhatsApp links for pilot and plan buttons', () => {
    const pilotEn = noraPlanHref('en')
    const planHe = noraPlanHref('he', 'צמיחה')
    if (NORA_LIVE) {
      expect(pilotEn).toBe(NORA_URL)
      expect(planHe).toBe(NORA_URL)
    } else {
      expect(pilotEn.startsWith(`${NORA_CONTACT}?text=`)).toBe(true)
      expect(decodeURIComponent(pilotEn)).toContain('pilot')
      expect(planHe.startsWith(`${NORA_CONTACT}?text=`)).toBe(true)
      expect(decodeURIComponent(planHe)).toContain('צמיחה')
    }
    expect(noraWhatsappHref()).toBe(NORA_CONTACT)
  })

  it('never links to a bare path on this site', () => {
    expect(noraCta().href).toMatch(/^(https:\/\/|mailto:)/)
  })
})
