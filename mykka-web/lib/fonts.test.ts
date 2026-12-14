import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PRELOADED_FONTS } from './fonts'

const css = readFileSync('app/fonts.css', 'utf8')
const used = new Set([...css.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]))
const files = readdirSync('public/fonts').filter((f) => f.endsWith('.woff2'))

describe('self-hosted fonts', () => {
  it('declares exactly the files in public/fonts', () => {
    expect([...used].sort()).toEqual(files.map((f) => `/fonts/${f}`).sort())
  })

  it('names each file by its content, since /fonts is cached for a year', () => {
    for (const file of files) {
      const hash = createHash('sha256').update(readFileSync(`public/fonts/${file}`)).digest('hex').slice(0, 8)
      expect(file).toContain(`.${hash}.woff2`)
    }
  })

  it('preloads only fonts the CSS uses', () => {
    for (const href of PRELOADED_FONTS) expect(used).toContain(href)
  })
})
