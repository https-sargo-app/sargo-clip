import { setUiStrings } from '@sargo/ui'
import { t } from '../../shared/i18n'

/** Textes internes des composants partagés, dans la langue de l'interface. */
export function applyUiStrings() {
  setUiStrings({
    close: t('ui.fermer'),
    none: t('ui.aucun'),
    invite: t('ui.inviter'),
    switchWorkspace: t('ui.changerEspace'),
    addTo: t('ui.ajouterA'),
    keys: {
      '⌘': t('ui.toucheCommande'),
      '⌥': t('ui.toucheOption'),
      '⇧': t('ui.toucheMaj'),
      '⌃': t('ui.toucheControle'),
      Ctrl: t('ui.toucheControle'),
      Shift: t('ui.toucheMaj'),
      Alt: t('ui.toucheAlt'),
      '↵': t('ui.toucheEntree'),
      Esc: t('ui.toucheEchap'),
    },
  })
}
