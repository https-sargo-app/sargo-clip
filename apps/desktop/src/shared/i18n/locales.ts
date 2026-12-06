/**
 * Langues de l'interface : nom affiché dans sa propre langue (endonyme) et sens d'écriture.
 * Le français est la langue source (catalogue `messages/fr`) ; les autres catalogues sont
 * traduits depuis le français.
 */

export const LOCALES = [
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'en', name: 'English', dir: 'ltr' },
] as const

export type Locale = (typeof LOCALES)[number]['code']
export type LocaleSetting = Locale | 'system'

export const SOURCE_LOCALE: Locale = 'fr'

const CODES = new Set<string>(LOCALES.map((l) => l.code))

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && CODES.has(value)
}

export function localeDir(code: Locale): 'ltr' | 'rtl' {
  return LOCALES.find((l) => l.code === code)?.dir ?? 'ltr'
}

/**
 * Première langue prise en charge parmi les langues préférées du système (« pt-BR »,
 * « zh-Hant-TW », « nb-NO »…) ; l'anglais sinon.
 */
export function matchLocale(preferred: readonly string[], fallback: Locale = 'en'): Locale {
  for (const raw of preferred) {
    const tag = raw.replace('_', '-').toLowerCase()
    const [lang, ...rest] = tag.split('-')
    if (!lang) continue
    // Variantes régionales distinguées.
    if (lang === 'pt') {
      const pt = rest.includes('pt') ? 'pt-PT' : 'pt-BR'
      if (isLocale(pt)) return pt
    }
    if (lang === 'zh') {
      const hant = rest.some((p) => p === 'hant' || p === 'tw' || p === 'hk' || p === 'mo')
      const zh = hant ? 'zh-TW' : 'zh-CN'
      if (isLocale(zh)) return zh
    }
    // Norvégien : « no » et « nn » lus en bokmål.
    const base = lang === 'no' || lang === 'nn' ? 'nb' : lang
    if (isLocale(base)) return base
  }
  return fallback
}
