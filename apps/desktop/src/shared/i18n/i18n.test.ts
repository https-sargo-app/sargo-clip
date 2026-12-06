import { afterEach, describe, expect, it } from 'vitest'
import {
  dateFormat,
  dir,
  loadCatalog,
  locale,
  LOCALES,
  matchLocale,
  setLocale,
  t,
  type Catalog,
  type Key,
} from '.'

afterEach(() => setLocale('fr'))

describe('textes de l’interface', () => {
  it('français par défaut, variables remplacées', () => {
    expect(locale()).toBe('fr')
    expect(t('compteARebours.passer')).toBe('Passer')
    expect(t('ui.ajouterA', { title: 'Dossiers' })).toBe('Ajouter — Dossiers')
    // Variable absente : laissée telle quelle.
    expect(t('ui.ajouterA')).toBe('Ajouter — {title}')
    // Clé inconnue : la clé elle-même.
    expect(t('compteARebours.inconnue' as Key)).toBe('compteARebours.inconnue')
  })

  it('autre langue chargée à la demande, sens d’écriture', async () => {
    expect(await setLocale('en')).toBe('en')
    expect(t('compteARebours.passer')).toBe('Skip')
    expect(dir()).toBe('ltr')
    expect(dateFormat({ month: 'long' }).format(new Date(2026, 11, 6))).toBe('December')
    // Langue inconnue : français.
    expect(await setLocale('xx')).toBe('fr')
    expect(dateFormat({ month: 'long' }).format(new Date(2026, 11, 6))).toBe('décembre')
  })

  it('langue de l’ordinateur : variantes régionales, anglais à défaut', () => {
    expect(matchLocale(['fr-CA'])).toBe('fr')
    const codes: readonly string[] = LOCALES.map((l) => l.code)
    expect(matchLocale(['de-AT', 'fr-FR'])).toBe(codes.includes('de') ? 'de' : 'fr')
    expect(matchLocale(['tlh'])).toBe('en')
    expect(matchLocale([])).toBe('en')
  })
})

/** Catégories de pluriel réellement atteintes par un nombre entier de 0 à 1000. */
function integerCategories(code: string): Set<string> {
  const rules = new Intl.PluralRules(code)
  const out = new Set<string>()
  for (let n = 0; n <= 1000; n++) out.add(rules.select(n))
  return out
}

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()

describe('catalogues', async () => {
  const source = (await loadCatalog('fr')) as unknown as Record<string, Record<string, unknown>>
  for (const { code } of LOCALES) {
    it(`${code} : mêmes clés, mêmes variables, pluriels complets`, async () => {
      const cat = (await loadCatalog(code)) as Catalog as unknown as Record<
        string,
        Record<string, unknown>
      >
      expect(Object.keys(cat).sort()).toEqual(Object.keys(source).sort())
      const needed = integerCategories(code)
      for (const [ns, entries] of Object.entries(source)) {
        expect(Object.keys(cat[ns]!).sort(), ns).toEqual(Object.keys(entries).sort())
        for (const [key, src] of Object.entries(entries)) {
          const msg = cat[ns]![key]
          const id = `${code} ${ns}.${key}`
          const srcVars = placeholders(typeof src === 'string' ? src : JSON.stringify(src))
          if (typeof src === 'string') {
            expect(typeof msg, id).toBe('string')
            expect((msg as string).trim(), id).not.toBe('')
            expect(placeholders(msg as string), id).toEqual(srcVars)
          } else {
            const forms = msg as Record<string, string>
            for (const c of needed) expect(forms[c], `${id} (${c})`).toBeTruthy()
            for (const form of Object.values(forms)) {
              for (const v of placeholders(form)) expect(srcVars, id).toContain(v)
            }
          }
        }
      }
    })
  }
})
