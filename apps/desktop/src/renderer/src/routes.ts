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
  /** Mode Zone : choix de la zone, puis son contour pendant l'enregistrement. */
  enregistreurZone: '/enregistreur/zone',
  enregistreurCadre: '/enregistreur/cadre',
  /** Notes de l'orateur (fenêtre flottante). */
  enregistreurNotes: '/enregistreur/notes',
  /** Rogner la fin, dessiner à l'écran, zones floutées. */
  enregistreurRogner: '/enregistreur/rogner',
  enregistreurDessin: '/enregistreur/dessin',
  enregistreurOutils: '/enregistreur/outils',
  enregistreurFlou: '/enregistreur/flou',
  enregistreurZonesFloutees: '/enregistreur/zones-floutees',
  /** Studio : fond de bureau et choix de la fenêtre au survol. */
  enregistreurFond: '/enregistreur/fond',
  enregistreurFenetres: '/enregistreur/fenetres',
  enregistreurFenetreChoisie: '/enregistreur/fenetre-choisie',
  /** Mode Caméra seule : grand aperçu, plein écran possible. */
  enregistreurCamera: '/enregistreur/camera',
  /** Écran 18. */
  lanceur: '/lanceur',
  video: (id: string) => `/video/${encodeURIComponent(id)}`,
  sousTitres: (id: string) => `/video/${encodeURIComponent(id)}/sous-titres`,
  montage: (id: string) => `/video/${encodeURIComponent(id)}/montage`,
  accueil: '/accueil',
  notifications: '/notifications',
  reglages: '/reglages',
  historique: '/historique',
  plusTard: '/plus-tard',
  capture: (id: string) => `/capture/${encodeURIComponent(id)}`,
  /** Fenêtre de sélection de la zone (écran figé). */
  captureZone: '/capture-zone',
  archives: '/archives',
  /** Compte demandé après les deux premières vidéos (décision du 7 déc. 2026). */
  activation: '/activation',
  corbeille: '/corbeille',
} as const
