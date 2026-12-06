/**
 * Textes de l'interface dans la langue choisie (processus principal et fenêtres).
 *
 * - `t('lanceur.enregistrer')` : texte du catalogue courant, le français à défaut.
 * - Variables : `t('video.vues', { name: 'Ada' })` remplace `{name}`.
 * - Pluriels : un message `{ one: '{count} vidéo', other: '{count} vidéos' }` est choisi
 *   selon `count` et les règles de la langue (Intl.PluralRules) ; `{count}` est formaté.
 *
 * Le français est inclus d'office (langue source et repli) ; les autres catalogues sont
 * chargés à la demande par `setLocale`.
 */

import { isLocale, localeDir, SOURCE_LOCALE, type Locale } from './locales'
import fr from './messages/fr'
import type { Catalog, Key, Message, Params, PluralMessage } from './types'

export * from './locales'
export type { Catalog, Key, Params } from './types'

const loaders: Record<Exclude<Locale, 'fr'>, () => Promise<{ default: Catalog }>> = {
  en: () => import('./messages/en'),
  es: () => import('./messages/es'),
  'pt-BR': () => import('./messages/pt-BR'),
  'pt-PT': () => import('./messages/pt-PT'),
  de: () => import('./messages/de'),
  it: () => import('./messages/it'),
  nl: () => import('./messages/nl'),
  ja: () => import('./messages/ja'),
  ko: () => import('./messages/ko'),
  'zh-CN': () => import('./messages/zh-CN'),
  'zh-TW': () => import('./messages/zh-TW'),
  ar: () => import('./messages/ar'),
  hi: () => import('./messages/hi'),
  ru: () => import('./messages/ru'),
  tr: () => import('./messages/tr'),
  pl: () => import('./messages/pl'),
  vi: () => import('./messages/vi'),
  id: () => import('./messages/id'),
  th: () => import('./messages/th'),
  he: () => import('./messages/he'),
  uk: () => import('./messages/uk'),
  sv: () => import('./messages/sv'),
  da: () => import('./messages/da'),
  nb: () => import('./messages/nb'),
  fi: () => import('./messages/fi'),
  cs: () => import('./messages/cs'),
  sk: () => import('./messages/sk'),
  hu: () => import('./messages/hu'),
  ro: () => import('./messages/ro'),
  el: () => import('./messages/el'),
  bg: () => import('./messages/bg'),
  hr: () => import('./messages/hr'),
  sr: () => import('./messages/sr'),
  sl: () => import('./messages/sl'),
  lt: () => import('./messages/lt'),
  lv: () => import('./messages/lv'),
  et: () => import('./messages/et'),
  ms: () => import('./messages/ms'),
  fa: () => import('./messages/fa'),
}

let current: Locale = SOURCE_LOCALE
let catalog: Catalog = fr
let plurals = new Intl.PluralRules(SOURCE_LOCALE)
let numbers = new Intl.NumberFormat(SOURCE_LOCALE)

/** Catalogue d'une langue (tests de cohérence des traductions). */
export async function loadCatalog(code: Locale): Promise<Catalog> {
  return code === 'fr' ? fr : (await loaders[code]()).default
}

/** Charge le catalogue de la langue (le français si elle est inconnue). */
export async function setLocale(code: string): Promise<Locale> {
  const next: Locale = isLocale(code) ? code : SOURCE_LOCALE
  catalog = await loadCatalog(next)
  current = next
  plurals = new Intl.PluralRules(next)
  numbers = new Intl.NumberFormat(next)
  return next
}

/** Langue courante (code BCP 47 : « fr », « pt-BR »…). */
export function locale(): Locale {
  return current
}

/** Sens d'écriture de la langue courante. */
export function dir(): 'ltr' | 'rtl' {
  return localeDir(current)
}

function lookup(cat: Catalog, key: string): Message | undefined {
  const dot = key.indexOf('.')
  const ns = (cat as unknown as Record<string, Record<string, Message> | undefined>)[
    key.slice(0, dot)
  ]
  return ns?.[key.slice(dot + 1)]
}

function isPlural(m: Message): m is PluralMessage {
  return typeof m === 'object' && m !== null
}

/** Texte traduit ; la clé elle-même si elle n'existe nulle part (repère en développement). */
export function t(key: Key, params?: Params): string {
  const message = lookup(catalog, key) ?? lookup(fr, key)
  if (message === undefined) return key
  let text: string
  if (isPlural(message)) {
    const count = Number(params?.['count'] ?? 0)
    const category = plurals.select(count) as keyof PluralMessage
    text = message[category] ?? message.other
  } else text = message
  if (!params) return text
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = params[name]
    if (value === undefined) return whole
    return typeof value === 'number' ? numbers.format(value) : String(value)
  })
}

/*
 * Formats de dates, nombres et durées relatives dans la langue courante, gardés en cache
 * (les créer coûte cher). À appeler au moment de formater, jamais au chargement du module :
 * la langue n'est connue qu'au démarrage.
 */
const formats = new Map<string, unknown>()

function cached<T>(kind: string, options: object | undefined, make: () => T): T {
  const id = `${current}|${kind}|${JSON.stringify(options ?? {})}`
  let f = formats.get(id) as T | undefined
  if (!f) {
    f = make()
    formats.set(id, f)
  }
  return f
}

export function dateFormat(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  return cached('date', options, () => new Intl.DateTimeFormat(current, options))
}

export function numberFormat(options?: Intl.NumberFormatOptions): Intl.NumberFormat {
  return cached('number', options, () => new Intl.NumberFormat(current, options))
}

export function relativeTimeFormat(
  options?: Intl.RelativeTimeFormatOptions,
): Intl.RelativeTimeFormat {
  return cached('relative', options, () => new Intl.RelativeTimeFormat(current, options))
}

/** Liste « a, b et c » dans la langue courante. */
export function listFormat(items: string[]): string {
  return cached('list', undefined, () => new Intl.ListFormat(current)).format(items)
}

/** Comparaison et casse de textes selon la langue courante (tri, recherche). */
export function compareText(a: string, b: string): number {
  return a.localeCompare(b, current)
}
export function lowerText(text: string): string {
  return text.toLocaleLowerCase(current)
}
export function upperText(text: string): string {
  return text.toLocaleUpperCase(current)
}
