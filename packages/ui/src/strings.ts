/**
 * Textes internes des composants (noms de touches lus par les lecteurs d'écran, libellés par
 * défaut). Français par défaut ; l'application les remplace au démarrage dans sa langue
 * (`setUiStrings`).
 */
export interface UiStrings {
  close: string
  none: string
  invite: string
  switchWorkspace: string
  /** « Ajouter — {title} » */
  addTo: string
  keys: Record<string, string>
}

export const uiStrings: UiStrings = {
  close: 'Fermer',
  none: 'Aucun',
  invite: 'Inviter des collègues',
  switchWorkspace: ', changer d’espace de travail',
  addTo: 'Ajouter — {title}',
  keys: {
    '⌘': 'Commande',
    '⌥': 'Option',
    '⇧': 'Maj',
    '⌃': 'Contrôle',
    Ctrl: 'Contrôle',
    Shift: 'Maj',
    Alt: 'Alt',
    '↵': 'Entrée',
    Esc: 'Échap',
  },
}

export function setUiStrings(next: Partial<UiStrings>) {
  Object.assign(uiStrings, next)
}
