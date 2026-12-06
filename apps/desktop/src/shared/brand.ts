/**
 * Mention « Créé par Sargo Digital » (décision du 3 déc. 2026) : dans l'application, sur les
 * vidéos partagées (filigrane et carton de fin) et sur les captures exportées. Toujours
 * présente, sans réglage pour la retirer.
 */
import { t } from './i18n'

/** « Créé par Sargo Digital », dans la langue courante. */
export const brandCredit = () => t('commun.mentionCredit')
/** « Téléchargez le vôtre gratuitement », dans la langue courante. */
export const brandCta = () => t('commun.mentionAppel')

/** Landing page de téléchargement (GitHub Pages). */
export const DOWNLOAD_URL = 'https://https-sargo-app.github.io/sargo-clip/'
/** Adresse affichée dans les vidéos et les images, où l'on ne peut pas cliquer. */
export const DOWNLOAD_URL_LABEL = 'https-sargo-app.github.io/sargo-clip'

/** Durée du carton de fin ajouté aux vidéos partagées. */
export const END_CARD_MS = 3000
