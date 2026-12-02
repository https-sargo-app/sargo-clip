/** Routes du renderer, nommées comme dans docs/CAHIER_DES_CHARGES.md (§2). */
export const routes = {
  catalogue: '/catalogue',
  bibliotheque: '/bibliotheque',
  enregistreur: '/enregistreur',
  /** Écran 2, découpé en fenêtres flottantes. */
  enregistreurCompteARebours: '/enregistreur/compte-a-rebours',
  enregistreurControles: '/enregistreur/controles',
  enregistreurBulle: '/enregistreur/bulle',
  enregistreurCapture: '/enregistreur/capture',
  enregistreurPret: '/enregistreur/pret',
  /** Écran 18. */
  lanceur: '/lanceur',
  video: (id: string) => `/video/${encodeURIComponent(id)}`,
  sousTitres: (id: string) => `/video/${encodeURIComponent(id)}/sous-titres`,
  montage: (id: string) => `/video/${encodeURIComponent(id)}/montage`,
  accueil: '/accueil',
  notifications: '/notifications',
  reglages: '/reglages',
  espace: (id: string) => `/espaces/${encodeURIComponent(id)}`,
  espaces: '/espaces',
  historique: '/historique',
  plusTard: '/plus-tard',
  capture: (id: string) => `/capture/${encodeURIComponent(id)}`,
  connexion: '/connexion',
  archives: '/archives',
  corbeille: '/corbeille',
  membre: (id: string) => `/membres/${encodeURIComponent(id)}`,
} as const
