#!/usr/bin/env node
/**
 * Images de la mention « Créé par Sargo Digital » incrustées dans les vidéos partagées
 * (décision du 3 déc. 2026) :
 * - resources/marque/filigrane.png : pastille du coin bas droit, fond encre translucide ;
 * - resources/marque/carton.png : bloc de texte du carton de fin (fond transparent, posé par
 *   ffmpeg sur un fond encre).
 * Dessinées en grand puis réduites par ffmpeg à la taille de chaque vidéo.
 *
 * Usage (depuis la racine) : node apps/desktop/scripts/marque.mjs
 * À relancer si les textes de src/shared/brand.ts changent ; les PNG sont versionnés.
 */
import { mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { chromium } from '@playwright/test'

const app = resolve(import.meta.dirname, '..')
const out = join(app, 'resources', 'marque')
mkdirSync(out, { recursive: true })

const brand = readFileSync(join(app, 'src', 'shared', 'brand.ts'), 'utf8')
const constant = (name) => {
  const m = new RegExp(`export const ${name} = '([^']+)'`).exec(brand)
  if (!m) throw new Error(`${name} introuvable dans brand.ts`)
  return m[1]
}
const CREDIT = constant('BRAND_CREDIT')
const CTA = constant('BRAND_CTA')
const URL_LABEL = constant('DOWNLOAD_URL_LABEL')

const require = createRequire(join(app, '..', '..', 'packages', 'ui', 'package.json'))
const fontDir = join(require.resolve('@fontsource/inter/package.json'), '..', 'files')
const font = (w) =>
  `data:font/woff2;base64,${readFileSync(join(fontDir, `inter-latin-${w}-normal.woff2`)).toString('base64')}`

const page = (body) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:400;src:url(${font(400)}) format('woff2')}
@font-face{font-family:Inter;font-weight:500;src:url(${font(500)}) format('woff2')}
html,body{margin:0;background:transparent}
body{font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased;display:inline-block}
.mark{display:inline-flex;align-items:center;justify-content:center;flex:none;background:#fff}
.mark i{display:block;border-radius:50%;background:#0A0A0A}
</style>${body}`

// Filigrane : 4× la taille voulue à 1080p (≈ 60 px de haut).
const watermark = page(`<div id="b" style="display:inline-flex;align-items:center;gap:28px;
padding:28px 52px 28px 32px;border-radius:999px;background:rgba(10,10,10,.72);color:#fff">
<span class="mark" style="width:96px;height:96px;border-radius:24px"><i style="width:38px;height:38px"></i></span>
<span style="display:flex;flex-direction:column;gap:6px;white-space:nowrap">
<span style="font-weight:500;font-size:48px;line-height:58px">${CREDIT}</span>
<span style="font-weight:400;font-size:38px;line-height:46px;color:#E5E5E5">${CTA} : ${URL_LABEL}</span>
</span></div>`)

// Carton de fin : bloc centré, 1600 px de large.
const card =
  page(`<div id="b" style="width:1600px;display:flex;flex-direction:column;align-items:center;
gap:40px;padding:40px 0;color:#fff;text-align:center">
<span class="mark" style="width:176px;height:176px;border-radius:44px"><i style="width:68px;height:68px"></i></span>
<span style="font-weight:500;font-size:112px;line-height:124px;letter-spacing:-.02em">${CREDIT}</span>
<span style="font-weight:400;font-size:64px;line-height:80px;color:#D4D4D4">${CTA}</span>
<span style="font-weight:500;font-size:60px;line-height:76px;padding:16px 48px;border-radius:999px;background:#fff;color:#0A0A0A">${URL_LABEL}</span>
</div>`)

const browser = await chromium.launch()
try {
  const ctx = await browser.newContext({ deviceScaleFactor: 1 })
  for (const [name, html] of [
    ['filigrane.png', watermark],
    ['carton.png', card],
  ]) {
    const p = await ctx.newPage()
    await p.setContent(html)
    await p.evaluate(() => globalThis.document.fonts.ready)
    await p.locator('#b').screenshot({ path: join(out, name), omitBackground: true })
    console.log(`${name} écrit`)
  }
} finally {
  await browser.close()
}
