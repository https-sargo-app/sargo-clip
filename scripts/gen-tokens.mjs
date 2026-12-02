// Génère packages/ui/src/tokens.css à partir de design/tokens.json (source de vérité)
// et de packages/ui/tokens.extra.json (valeurs relevées dans les maquettes, manquantes dans tokens.json).
// Usage : node scripts/gen-tokens.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const tokens = JSON.parse(readFileSync(resolve(root, 'design/tokens.json'), 'utf8')).app
const extra = JSON.parse(readFileSync(resolve(root, 'packages/ui/tokens.extra.json'), 'utf8'))
const out = resolve(root, 'packages/ui/src/tokens.css')

const px = (n) => `${n}px`
const lines = []
const section = (title, entries, prefix, fmt = (v) => v) => {
  lines.push(`  /* ${title} */`)
  for (const [k, v] of Object.entries(entries)) lines.push(`  --sc-${prefix}-${k}: ${fmt(v)};`)
}

section('Couleurs — design/tokens.json', tokens.color, 'color')
section('Couleurs — tokens.extra.json', extra.color, 'color')
section('Rayons', tokens.radius, 'radius', px)
section('Hauteurs', tokens.height, 'height', px)
section('Ombres', tokens.shadow, 'shadow')
section('Mise en page', tokens.layout, 'layout', px)
lines.push('  /* Typographie */')
lines.push(`  --sc-font-family: ${tokens.font.family};`)

const css = `/* Fichier généré par scripts/gen-tokens.mjs — ne pas modifier à la main. */\n:root {\n${lines.join('\n')}\n}\n`

if (process.argv.includes('--check')) {
  let current = ''
  try {
    current = readFileSync(out, 'utf8')
  } catch {
    /* absent */
  }
  if (current !== css) {
    console.error('tokens.css est désynchronisé : lancez `pnpm tokens`.')
    process.exit(1)
  }
  console.log('tokens.css à jour.')
} else {
  writeFileSync(out, css)
  console.log(`Écrit : ${out}`)
}
