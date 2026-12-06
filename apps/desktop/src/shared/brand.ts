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

/**
 * @deprecated Texte français figé au chargement du module : utiliser `brandCredit()`.
 * Gardé le temps que les écrans passent à la fonction.
 */
export const BRAND_CREDIT = 'Créé par Sargo Digital'
/** @deprecated Texte français figé au chargement du module : utiliser `brandCta()`. */
export const BRAND_CTA = 'Téléchargez le vôtre gratuitement'

/** Landing page de téléchargement (GitHub Pages). */
export const DOWNLOAD_URL = 'https://https-sargo-app.github.io/sargo-clip/'
/** Adresse affichée dans les vidéos et les images, où l'on ne peut pas cliquer. */
export const DOWNLOAD_URL_LABEL = 'https-sargo-app.github.io/sargo-clip'

/** Durée du carton de fin ajouté aux vidéos partagées. */
export const END_CARD_MS = 3000
