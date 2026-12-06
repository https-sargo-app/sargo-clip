/**
 * Textes écrits par le script de la page (erreurs du formulaire, remerciement).
 * Le français est la langue source ; les pages des autres langues fournissent leur traduction
 * dans `<script type="application/json" id="textes">` (i18n/pages.ts, fichiers i18n/<langue>.json).
 */
export const TEXTES = {
  erreurPrenom: 'Indiquez votre prénom.',
  erreurNom: 'Indiquez votre nom.',
  erreurEmail: 'Indiquez votre e-mail professionnel.',
  erreurEmailInvalide: 'Cette adresse e-mail n’est pas valide.',
  erreurEntreprise: 'Indiquez le nom de votre entreprise.',
  erreurTelephone: 'Ce numéro de téléphone n’est pas valide.',
  erreurConsentement: 'Cochez cette case pour continuer.',
  unChampACorriger: 'Un champ est à corriger avant le téléchargement.',
  champsACorriger: 'Champs à corriger avant le téléchargement : {count}.',
  merci: 'Merci {prenom}, à vous de filmer.',
}

export type TexteKey = keyof typeof TEXTES

let loaded: Partial<Record<TexteKey, string>> | null = null

/** Texte dans la langue de la page, variables `{nom}` remplacées. */
export function texte(key: TexteKey, vars: Record<string, string | number> = {}): string {
  if (loaded === null) {
    loaded = {}
    const el = typeof document === 'undefined' ? null : document.getElementById('textes')
    if (el?.textContent) {
      try {
        loaded = JSON.parse(el.textContent) as Partial<Record<TexteKey, string>>
      } catch {
        // Textes illisibles : français.
      }
    }
  }
  const raw = loaded[key] ?? TEXTES[key]
  return raw.replace(/\{(\w+)\}/g, (all, name: string) => (name in vars ? String(vars[name]) : all))
}
