import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Prekliči',
  termine: 'Končano',
  fermer: 'Zapri',
  camera: 'Kamera',
  apercuCamera: 'Predogled kamere',
  niveauMicro: 'Raven mikrofona',
  notesOrateur: 'Opombe govornika',
  couleurLibre: 'Barva po meri',
  aucuneCamera: 'Ni zaznane kamere',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Območja za zameglitev',
  flouChoisirZones: 'Izberite območja za zameglitev',
  zoneFloutee: 'Zamegljeno območje',
  retirerZoneFloutee: 'Odstrani zamegljeno območje {number}',
  flouMaximum: {
    one: 'Največ {count} območje',
    two: 'Največ {count} območji',
    few: 'Največ {count} območja',
    other: 'Največ {count} območij',
  },
  flouConsigne: 'Povlecite, da izberete območja za zameglitev',
  toutEffacer: 'Počisti vse',

  // Bubble.tsx
  bulleTitre: 'Mehurček kamere',
  afficherCamera: 'Pokaži kamero',
  tailleEtFormeBulle: 'Velikost in oblika mehurčka',
  tailleBulle: 'Velikost mehurčka',
  reglagesCamera: 'Nastavitve kamere',
  fermerPanneauCamera: 'Zapri ploščo kamere',
  forme: 'Oblika',
  filtre: 'Filter',
  arrierePlan: 'Ozadje',
  aucunArrierePlan: 'Brez ozadja',
  flouLeger: 'Rahla zameglitev',
  flouFort: 'Močna zameglitev',
  fondGrisClair: 'Svetlo sivo ozadje',
  fondGris: 'Sivo ozadje',
  fondNoir: 'Črno ozadje',
  imageArrierePlan: 'Slika za ozadje…',
  preparationDetourage: 'Priprava odstranjevanja ozadja…',
  arrierePlansIndisponibles:
    'Ozadja v tem računalniku niso na voljo (potrebno je grafično pospeševanje).',
  effetMiroir: 'Zrcaljenje',

  // CameraStage.tsx
  cameraSeule: 'Samo kamera',
  imageCamera: 'Slika kamere',
  quitterPleinEcran: 'Zapri celozaslonski način',
  pleinEcran: 'Cel zaslon',

  // Controls.tsx
  controlesEnregistrement: 'Kontrolniki snemanja',
  arreterEtTerminer: 'Ustavi in končaj',
  reprendre: 'Nadaljuj',
  pause: 'Premor',
  revenirEtRogner: 'Previj nazaj in obreži',
  dureeEnregistree: 'Posneti čas',
  microMuetDetail: 'Ni zajetega zvoka: preverite, ali mikrofon ni utišan ali izključen.',
  microMuet: 'Mikrofon utišan?',
  ajouterRepere: 'Dodaj zaznamek',
  ajouterRepereRaccourci: 'Dodaj zaznamek ({keys})',
  repereAjoute: 'Zaznamek {number} dodan',
  dessinerEcran: 'Riši po zaslonu',
  recommencer: 'Začni znova',
  annulerEtSupprimer: 'Prekliči in izbriši',

  // Draw.tsx
  dessinEcran: 'Risanje po zaslonu',
  outilsDessin: 'Orodja za risanje',

  // Notes.tsx
  notes: 'Opombe',
  terminer: 'Končano',
  modifier: 'Uredi',
  fermerNotes: 'Zapri opombe',
  texteNotes: 'Besedilo opomb',
  notesExemple: '# Uvod\nTukaj napišite opombe. Vrstica, ki se začne z #, postane naslov.',
  aucuneNote: 'Ni opomb. Izberite „Uredi“, da jih napišete.',
  pauseDefilement: 'Začasno ustavi pomikanje',
  lancerDefilement: 'Zaženi pomikanje',
  vitesse: 'Hitrost',
  vitesseDefilement: 'Hitrost pomikanja',

  // Ready.tsx
  videoPrete: 'Vaš video je pripravljen',
  enregistreeLocalement: 'Shranjeno v tem računalniku v obliki MP4.',
  afficherDansDossier: 'Pokaži v mapi',
  ouvrirVideo: 'Odpri video',
  partager: 'Deli',
  refaireEnregistrement: 'Posnemi znova',
  finalisation: 'Dokončevanje videa…',
  conversionLocale: 'Pretvarjanje v MP4 v tem računalniku.',
  conversionVideo: 'Pretvarjanje videa',

  // RecordZone.tsx
  choisirZone: 'Izberite območje za snemanje',
  zoneConsigne: 'Povlecite, da izberete območje za snemanje',

  // Studio.tsx
  fondStudio: 'Ozadje studia',
  choisirFenetre: 'Izberite okno za snemanje',
  choisirFenetreNommee: 'Izberi „{name}“',
  enregistrerFenetreNommee: 'Snemaj okno „{name}“',
  fenetresOuvertes: 'Odprta okna',
  rechercheFenetres: 'Iskanje oken…',
  fenetreConsigne: 'Postavite kazalec na okno in kliknite, da ga začnete snemati',
  fenetreChoisie: 'Izbrano okno',

  // Trim.tsx
  secondesRognees: 'Obrezano: {seconds} s',
  retablir: 'Obnovi',
  reprendreEnregistrement: 'Nadaljuj snemanje',
  rognerFin: 'Obreži konec posnetka',
  dureeARogner: 'Trajanje za obrezovanje',
  quitter: 'Zapri',
  rognerResume: 'bo obrezano · obnovite lahko do konca snemanja',
  rogner: 'Obreži',
} satisfies Catalog['enregistreur']
