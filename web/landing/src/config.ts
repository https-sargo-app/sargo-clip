/**
 * Adresses de téléchargement et de contact de la landing page.
 * Les installateurs sont publiés dans les GitHub Releases du dépôt (décision Q5) ;
 * les noms de fichiers ne portent pas de numéro de version, si bien que « latest » suffit.
 */
export const REPO_URL = 'https://github.com/https-sargo-app/sargo-clip'
export const RELEASES_URL = 'https://github.com/https-sargo-app/sargo-clip/releases/latest'
export const WINDOWS_URL = RELEASES_URL + '/download/Sargo-Clip-Setup.exe'
export const MAC_URL = RELEASES_URL + '/download/Sargo-Clip.dmg'
export const ISSUES_URL = REPO_URL + '/issues'
/** Adresse publique du site (GitHub Pages) : liens `hreflang` entre les langues. */
export const SITE_URL = 'https://https-sargo-app.github.io/sargo-clip/'

/**
 * Outil qui reçoit les coordonnées du formulaire (CRM, e-mailing : décision Q6, outil non choisi).
 * Vide : la page est construite sans formulaire, avec un téléchargement direct (vite.config.ts).
 * Renseigné (variable VITE_LEAD_ENDPOINT au moment du build) : formulaire avant téléchargement,
 * envoi JSON par POST, puis téléchargement, même si l'envoi échoue.
 */
// `?.` : ce module est aussi lu par vite.config.ts (Node), où import.meta.env n'existe pas.
export const LEAD_ENDPOINT: string = (import.meta.env?.VITE_LEAD_ENDPOINT ?? '').trim()

export type Os = 'windows' | 'mac'

export const SYSTEMS: Record<Os, { label: string; url: string }> = {
  windows: { label: 'Windows', url: WINDOWS_URL },
  mac: { label: 'Mac', url: MAC_URL },
}
