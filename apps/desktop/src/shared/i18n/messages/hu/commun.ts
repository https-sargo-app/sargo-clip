import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Nincs',
  flouZones: { one: '{count} terület', other: '{count} terület' },

  // shared/share.ts
  nomVideoDefaut: 'Videó',
  fichierExtrait: 'részlet',
  fichierCarre: 'négyzetes',
  fichierSousTitres: 'feliratok',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Kijelölés',
  outilFleche: 'Nyíl',
  outilCadre: 'Keret',
  outilTexte: 'Szöveg',
  outilNumero: 'Szám',
  outilFlou: 'Elmosás',
  outilSurligner: 'Kiemelés',
  couleurCaptureRouge: 'piros',
  couleurCaptureBleu: 'kék',
  couleurCaptureJaune: 'sárga',
  couleurCaptureNoir: 'fekete',
  annotationFleche: 'Nyíl',
  annotationCadre: 'Keret',
  annotationRectangle: 'Téglalap',
  annotationSurlignage: 'Kiemelés',
  annotationSurligneur: 'Kiemelő',
  annotationZoneMasquee: 'Elrejtett terület',
  annotationFlouDetail: 'Elmosás · olvashatatlan az exportált képen',
  annotationTexteVide: 'Üres szöveg',
  annotationTexte: 'Szöveg',
  annotationNumeroTitre: '{n}. szám',
  annotationNumero: 'Szám',
  titreCapture: 'Képernyőkép – {date}, {time}',

  // shared/drawing.ts
  dessinStylo: 'Toll',
  dessinFleche: 'Nyíl',
  dessinGomme: 'Radír',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Piros',
  couleurNoir: 'Fekete',
  couleurBlanc: 'Fehér',
  couleurGris: 'Szürke',
  couleurGrisClair: 'Világosszürke',

  // shared/backdrop.ts
  fondCraie: 'Kréta',
  fondPapier: 'Papír',
  fondArdoise: 'Pala',
  fondBraise: 'Parázs',
  fondTrame: 'Szövet',
  fondCiel: 'Ég',
  fondAcier: 'Acél',
  fondPeche: 'Barack',
  fondNuit: 'Éjszaka',

  // shared/bubble.ts
  formeRond: 'Kör',
  formeCarre: 'Négyzet',
  formePaysage: 'Fekvő',
  formePortrait: 'Álló',
  filtreAucun: 'Nincs',
  filtreLumineux: 'Világos',
  filtreChaud: 'Meleg',
  filtreFroid: 'Hideg',
  filtreNoirEtBlanc: 'Fekete-fehér',

  // shared/titles.ts
  titreEnregistrement: 'Felvétel – {date}, {time}',

  // shared/brand.ts
  mentionCredit: 'Készítette: Sargo Digital',
  mentionAppel: 'Töltse le ingyen',

  // shared/chapters.ts
  repere: '{n}. jelölő',
  chapitreSansTitre: 'Névtelen',
  chapitreIntroduction: 'Bevezetés',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Francia',
  langueEn: 'Angol',
  langueEs: 'Spanyol',
  langueDe: 'Német',
  langueIt: 'Olasz',
  languePt: 'Portugál',
  langueNl: 'Holland',
  langueAr: 'Arab',
} satisfies Catalog['commun']
