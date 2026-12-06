import { STORAGE_KEY } from '../i18n/pages-client'

/** Sélecteur de langue du pied de page : mémorise le choix puis ouvre la page de la langue. */
export function setupLanguage() {
  const select = document.querySelector<HTMLSelectElement>('select[data-langues]')
  if (!select) return
  select.addEventListener('change', () => {
    const option = select.selectedOptions[0]
    if (!option) return
    try {
      localStorage.setItem(STORAGE_KEY, option.dataset['code'] ?? '')
    } catch {
      // Stockage indisponible : le choix vaut pour cette visite.
    }
    window.location.assign(option.value + window.location.hash)
  })
}
