import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../../../..')
const tokens = JSON.parse(readFileSync(resolve(root, 'design/tokens.json'), 'utf8')).app
const css = readFileSync(resolve(root, 'packages/ui/src/tokens.css'), 'utf8')

describe('tokens.css', () => {
  it('reprend chaque couleur de design/tokens.json', () => {
    for (const [name, value] of Object.entries<string>(tokens.color)) {
      expect(css).toContain(`--sc-color-${name}: ${value};`)
    }
  })

  it('reprend rayons, hauteurs et ombres', () => {
    for (const [name, value] of Object.entries<number>(tokens.radius))
      expect(css).toContain(`--sc-radius-${name}: ${value}px;`)
    for (const [name, value] of Object.entries<number>(tokens.height))
      expect(css).toContain(`--sc-height-${name}: ${value}px;`)
    for (const [name, value] of Object.entries<string>(tokens.shadow))
      expect(css).toContain(`--sc-shadow-${name}: ${value};`)
  })

  it('n’utilise aucune couleur en dur dans les composants hors tokens', () => {
    const allowed = new Set(Object.values<string>(tokens.color).map((c) => c.toUpperCase()))
    const dir = resolve(root, 'packages/ui/src/components')
    const files = readdirSync(dir)
      .filter((f) => f.endsWith('.module.css'))
      .map((f) => [f, readFileSync(resolve(dir, f), 'utf8')] as const)
    for (const [file, content] of files) {
      const hexes = content.match(/#[0-9A-Fa-f]{6}\b/g) ?? []
      for (const hex of hexes) expect(allowed, `${file} : ${hex}`).toContain(hex.toUpperCase())
    }
  })
})
