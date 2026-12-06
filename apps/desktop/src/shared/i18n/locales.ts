/**
 * Langues de l'interface : nom affiché dans sa propre langue (endonyme) et sens d'écriture.
 * Le français est la langue source (catalogue `messages/fr`) ; les autres catalogues sont
 * traduits depuis le français.
 */

export const LOCALES = [
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'pt-BR', name: 'Português (Brasil)', dir: 'ltr' },
  { code: 'pt-PT', name: 'Português (Portugal)', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
  { code: 'it', name: 'Italiano', dir: 'ltr' },
  { code: 'nl', name: 'Nederlands', dir: 'ltr' },
  { code: 'ja', name: '日本語', dir: 'ltr' },
  { code: 'ko', name: '한국어', dir: 'ltr' },
  { code: 'zh-CN', name: '简体中文', dir: 'ltr' },
  { code: 'zh-TW', name: '繁體中文', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', name: 'Русский', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe', dir: 'ltr' },
  { code: 'pl', name: 'Polski', dir: 'ltr' },
  { code: 'vi', name: 'Tiếng Việt', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'th', name: 'ไทย', dir: 'ltr' },
  { code: 'he', name: 'עברית', dir: 'rtl' },
  { code: 'uk', name: 'Українська', dir: 'ltr' },
  { code: 'sv', name: 'Svenska', dir: 'ltr' },
  { code: 'da', name: 'Dansk', dir: 'ltr' },
  { code: 'nb', name: 'Norsk bokmål', dir: 'ltr' },
  { code: 'fi', name: 'Suomi', dir: 'ltr' },
  { code: 'cs', name: 'Čeština', dir: 'ltr' },
  { code: 'sk', name: 'Slovenčina', dir: 'ltr' },
  { code: 'hu', name: 'Magyar', dir: 'ltr' },
  { code: 'ro', name: 'Română', dir: 'ltr' },
  { code: 'el', name: 'Ελληνικά', dir: 'ltr' },
  { code: 'bg', name: 'Български', dir: 'ltr' },
  { code: 'hr', name: 'Hrvatski', dir: 'ltr' },
  { code: 'sr', name: 'Српски', dir: 'ltr' },
  { code: 'sl', name: 'Slovenščina', dir: 'ltr' },
  { code: 'lt', name: 'Lietuvių', dir: 'ltr' },
  { code: 'lv', name: 'Latviešu', dir: 'ltr' },
  { code: 'et', name: 'Eesti', dir: 'ltr' },
  { code: 'ms', name: 'Bahasa Melayu', dir: 'ltr' },
  { code: 'fa', name: 'فارسی', dir: 'rtl' },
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
