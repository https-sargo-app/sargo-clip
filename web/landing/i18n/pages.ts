/**
 * Landing page multilingue : une page par langue (`en/index.html`, `ar/index.html`…), générée
 * au moment du build à partir de la page française (`index.html`, langue source).
 *
 * - Les textes à traduire sont repérés automatiquement dans le HTML : chaque élément qui ne
 *   contient que du texte et des balises de phrase sans classe (`<a>`, `<em>`, `<strong>`, `<br>`…)
 *   forme une unité, balises comprises ; un texte isolé entre d'autres éléments aussi. S'y ajoutent les
 *   attributs lus par les lecteurs d'écran ou les moteurs (`alt`, `title`, `aria-label`,
 *   `placeholder`, `data-title`, `<meta name="description">`).
 * - Une traduction (`i18n/<langue>.json`) associe le texte français, espaces normalisés, à sa
 *   traduction. Les balises doivent être reprises à l'identique (seul l'ordre peut changer).
 * - Textes écrits par le script (erreurs du formulaire…) : `textes` du même fichier, clés de
 *   `src/textes.ts`.
 *
 * Une traduction incomplète ou périmée (texte français modifié) fait échouer le build.
 */

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type DefaultTreeAdapterTypes as T, parse, parseFragment, serialize } from 'parse5'
import { LOCALES } from '../../../apps/desktop/src/shared/i18n/locales'
import { TEXTES } from '../src/textes'
import { STORAGE_KEY } from './pages-client'

export { STORAGE_KEY }

export { LOCALES }
export type LandingLocale = (typeof LOCALES)[number]['code']

export interface LandingTranslation {
  /** Texte français (HTML, espaces normalisés) → traduction. */
  page: Record<string, string>
  /** Textes du script : mêmes clés que `src/textes.ts`. */
  textes: Record<keyof typeof TEXTES, string>
}

/** Une unité à traduire, avec de quoi la situer dans la page (pour les traducteurs). */
export interface Unit {
  key: string
  context: string
}

/** Balises de phrase : elles restent dans l'unité de leur parent. */
const PHRASING = new Set([
  'a',
  'abbr',
  'b',
  'bdi',
  'br',
  'code',
  'em',
  'i',
  'kbd',
  'mark',
  's',
  'small',
  'span',
  'strong',
  'sub',
  'sup',
  'time',
  'u',
  'wbr',
])
const SKIP = new Set(['script', 'style', 'svg', 'template', 'noscript', 'select'])
// `data-title` : titre de fenêtre écrit par le script quand on change d'onglet (src/main.ts).
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder', 'data-title']
const LETTER = /\p{L}/u
/** Langues écrites sans espaces entre les mots. */
const NO_SPACES = new Set<string>(['ja', 'zh-CN', 'zh-TW'])

type Node = T.ChildNode | T.Document | T.Element
const isElement = (n: Node): n is T.Element => 'tagName' in n
const isText = (n: Node): n is T.TextNode => n.nodeName === '#text'
const attr = (el: T.Element, name: string) => el.attrs.find((a) => a.name === name)
const normalize = (html: string) => html.replace(/\s+/g, ' ').trim()

function textOf(n: Node): string {
  if (isText(n)) return n.value
  return 'childNodes' in n ? n.childNodes.map(textOf).join('') : ''
}

/**
 * Élément qui ne contient que du texte et des balises de phrase sans classe (`<em>`, `<b>`,
 * `<a href>`…). Une balise avec une classe est un élément de mise en page : ses textes forment
 * des unités séparées.
 */
function phrasingOnly(el: T.Element): boolean {
  return el.childNodes.every(
    (c) =>
      c.nodeName === '#text' ||
      c.nodeName === '#comment' ||
      (isElement(c) && PHRASING.has(c.tagName) && !attr(c, 'class') && phrasingOnly(c)),
  )
}

function describe(el: T.Element): string {
  const cls = attr(el, 'class')?.value.split(/\s+/)[0]
  return cls ? `${el.tagName}.${cls}` : el.tagName
}

type Visit = (unit: { key: string; context: string }, apply: (translation: string) => void) => void

/** Parcourt les unités à traduire d'un document. */
/**
 * `spaces` : garder l'espace autour d'un texte isolé (« Dites-le en <span>vidéo</span> »). Faux
 * pour les langues écrites sans espaces entre les mots (japonais, chinois).
 */
function walk(doc: T.Document, visit: Visit, spaces = true) {
  const rec = (node: Node, path: string) => {
    if (!isElement(node) && !('childNodes' in node)) return
    if (isElement(node)) {
      if (SKIP.has(node.tagName) || attr(node, 'translate')?.value === 'no') return
      for (const name of ATTRS) {
        const a = attr(node, name)
        if (a && LETTER.test(a.value)) {
          visit({ key: normalize(a.value), context: `${path} @${name}` }, (t) => (a.value = t))
        }
      }
      if (node.tagName === 'meta' && attr(node, 'name')?.value === 'description') {
        const a = attr(node, 'content')!
        visit({ key: normalize(a.value), context: 'meta description' }, (t) => (a.value = t))
      }
      const here = `${path} > ${describe(node)}`
      if (node.childNodes.length && phrasingOnly(node) && LETTER.test(textOf(node))) {
        const key = normalize(serialize(node))
        visit({ key, context: here }, (t) => {
          node.childNodes = parseFragment(node, t, {}).childNodes
          for (const c of node.childNodes) c.parentNode = node
        })
        // Attributs des balises intérieures (aria-label d'un lien…), après remplacement.
        const inner = (n: Node) => {
          if (!isElement(n)) return
          for (const name of ATTRS) {
            const a = attr(n, name)
            if (a && LETTER.test(a.value)) {
              visit({ key: normalize(a.value), context: `${here} @${name}` }, (t) => (a.value = t))
            }
          }
          n.childNodes.forEach(inner)
        }
        node.childNodes.forEach(inner)
        return
      }
      for (const c of node.childNodes) {
        if (isText(c) && LETTER.test(c.value)) {
          visit({ key: normalize(c.value), context: `${here} (texte)` }, (t) => {
            const lead = spaces && /^\s/.test(c.value) ? ' ' : ''
            const tail = spaces && /\s$/.test(c.value) ? ' ' : ''
            c.value = lead + t + tail
          })
        } else rec(c, here)
      }
      return
    }
    for (const c of node.childNodes) rec(c, path)
  }
  rec(doc, '')
}

/** Textes à traduire de la page française, dans l'ordre de la page, sans doublons. */
export function extractUnits(html: string): Unit[] {
  const seen = new Map<string, Unit>()
  walk(parse(html), (u) => {
    if (!seen.has(u.key)) seen.set(u.key, u)
  })
  return [...seen.values()]
}

// Balises et commentaires (`<!-- si:formulaire -->`, lus au build) à reprendre à l'identique.
const tags = (html: string) =>
  [...html.matchAll(/<\/?[a-z][^>]*>|<!--[\s\S]*?-->/gi)]
    .map((m) => m[0].replace(/\s+/g, ' '))
    .sort()

/** Problèmes d'une traduction : textes manquants, en trop, balises ou variables différentes. */
export function checkTranslation(units: Unit[], tr: LandingTranslation): string[] {
  const problems: string[] = []
  const keys = new Set(units.map((u) => u.key))
  for (const u of units) {
    const t = tr.page[u.key]
    if (t === undefined || !t.trim()) problems.push(`manquant : ${u.key}`)
    else if (tags(t).join() !== tags(u.key).join()) problems.push(`balises : ${u.key}`)
  }
  for (const k of Object.keys(tr.page)) if (!keys.has(k)) problems.push(`en trop : ${k}`)
  for (const [k, fr] of Object.entries(TEXTES) as [keyof typeof TEXTES, string][]) {
    const t = tr.textes?.[k]
    const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()
    if (!t?.trim()) problems.push(`textes.${k} manquant`)
    else if (vars(t).join() !== vars(fr).join()) problems.push(`textes.${k} : variables`)
  }
  return problems
}

/** Page d'une langue : textes traduits, `lang`/`dir`, liens relatifs remontés d'un dossier. */
export function localizePage(
  html: string,
  code: LandingLocale,
  dir: 'ltr' | 'rtl',
  tr: LandingTranslation,
): string {
  const doc = parse(html)
  walk(
    doc,
    (u, apply) => {
      const t = tr.page[u.key]
      if (t !== undefined) apply(t)
    },
    !NO_SPACES.has(code),
  )
  const rel = (n: Node) => {
    if (!isElement(n)) return
    for (const a of n.attrs) {
      if ((a.name === 'src' || a.name === 'href') && a.value.startsWith('./')) {
        a.value = '../' + a.value.slice(2)
      }
    }
    if ('content' in n) (n as T.Template).content.childNodes.forEach(rel)
    n.childNodes.forEach(rel)
  }
  doc.childNodes.forEach(rel)
  const root = doc.childNodes.find(isElement)!
  root.attrs = root.attrs.filter((a) => a.name !== 'lang' && a.name !== 'dir')
  root.attrs.push({ name: 'lang', value: code }, { name: 'dir', value: dir })
  const out = serialize(doc)
  // Textes du script, lus par src/textes.ts.
  const json = JSON.stringify(tr.textes).replace(/</g, '\\u003c')
  return out.replace(
    '</head>',
    `<script type="application/json" id="textes">${json}</script></head>`,
  )
}

/** Langues traduites (fichier présent dans i18n/), français exclu. */
export function translatedLocales(root: string) {
  return LOCALES.filter((l) => l.code !== 'fr' && existsSync(join(root, 'i18n', `${l.code}.json`)))
}

/**
 * Écrit `<langue>/index.html` pour chaque langue traduite (fichiers générés, ignorés par git)
 * et renvoie les entrées du build. Lève une erreur si une traduction est incomplète.
 */
export function generatePages(root: string): Record<string, string> {
  const source = readFileSync(join(root, 'index.html'), 'utf8')
  const units = extractUnits(source)
  const inputs: Record<string, string> = {}
  const errors: string[] = []
  for (const l of LOCALES) {
    if (l.code === 'fr') continue
    const file = join(root, 'i18n', `${l.code}.json`)
    const out = join(root, l.code)
    if (!existsSync(file)) {
      rmSync(out, { recursive: true, force: true })
      continue
    }
    const tr = JSON.parse(readFileSync(file, 'utf8')) as LandingTranslation
    const problems = checkTranslation(units, tr)
    if (problems.length) {
      errors.push(`${l.code} :\n  ${problems.slice(0, 10).join('\n  ')}`)
      continue
    }
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'index.html'), localizePage(source, l.code, l.dir, tr))
    inputs[`langue-${l.code}`] = join(out, 'index.html')
  }
  if (errors.length) throw new Error(`Traductions de la landing à compléter\n${errors.join('\n')}`)
  return inputs
}

/**
 * Page française (racine) : envoie le visiteur vers la page de la langue de son navigateur,
 * l'anglais à défaut, sauf s'il a déjà choisi une langue ou lit le français.
 * Mêmes règles que `matchLocale` de l'application (variantes pt, zh, no).
 */
export function redirectScript(codes: readonly string[]): string {
  return `(function () {
  try { if (localStorage.getItem('${STORAGE_KEY}')) return } catch (e) {}
  var codes = ${JSON.stringify(codes)}
  var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']
  var go = function (code) { location.replace('./' + code + '/' + location.hash) }
  for (var i = 0; i < prefs.length; i++) {
    var tag = String(prefs[i]).replace('_', '-').toLowerCase()
    var parts = tag.split('-')
    var lang = parts[0]
    if (!lang) continue
    if (lang === 'fr') return
    var code = lang === 'no' || lang === 'nn' ? 'nb' : lang
    if (lang === 'pt') code = parts.indexOf('pt') > 0 ? 'pt-PT' : 'pt-BR'
    if (lang === 'zh') code = /-(hant|tw|hk|mo)(-|$)/.test(tag) ? 'zh-TW' : 'zh-CN'
    if (codes.indexOf(code) >= 0) return go(code)
  }
  if (prefs[0] && codes.indexOf('en') >= 0) go('en')
})()`
}

/** Liens `hreflang` et options du sélecteur de langue d'une page (`depth` : 0 racine, 1 langue). */
export function languageLinks(
  current: string,
  depth: 0 | 1,
  site: string,
  available: readonly { code: string; name: string }[],
) {
  const up = depth ? '../' : './'
  const href = (code: string) => (code === 'fr' ? up : `${up}${code}/`)
  const abs = (code: string) => (code === 'fr' ? site : `${site}${code}/`)
  const sorted = [...available].sort((a, b) => new Intl.Collator('en').compare(a.name, b.name))
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const head = [
    ...available.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${abs(l.code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${site}" />`,
  ].join('\n    ')
  const options = sorted
    .map(
      (l) =>
        `<option value="${esc(href(l.code))}" data-code="${l.code}" lang="${l.code}"${l.code === current ? ' selected' : ''}>${esc(l.name)}</option>`,
    )
    .join('')
  return { head, options }
}
