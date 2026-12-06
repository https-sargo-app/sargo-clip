import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Puudub',
  flouZones: { one: '{count} ala', other: '{count} ala' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'katkend',
  fichierCarre: 'ruut',
  fichierSousTitres: 'subtiitrid',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Vali',
  outilFleche: 'Nool',
  outilCadre: 'Raam',
  outilTexte: 'Tekst',
  outilNumero: 'Number',
  outilFlou: 'Hägustus',
  outilSurligner: 'Esiletõst',
  couleurCaptureRouge: 'punane',
  couleurCaptureBleu: 'sinine',
  couleurCaptureJaune: 'kollane',
  couleurCaptureNoir: 'must',
  annotationFleche: 'Nool',
  annotationCadre: 'Raam',
  annotationRectangle: 'Ristkülik',
  annotationSurlignage: 'Esiletõst',
  annotationSurligneur: 'Esiletõstja',
  annotationZoneMasquee: 'Peidetud ala',
  annotationFlouDetail: 'Hägustus · eksporditud pildil loetamatu',
  annotationTexteVide: 'Tühi tekst',
  annotationTexte: 'Tekst',
  annotationNumeroTitre: 'Number {n}',
  annotationNumero: 'Number',
  titreCapture: 'Kuvatõmmis {date} kell {time}',

  // shared/drawing.ts
  dessinStylo: 'Pliiats',
  dessinFleche: 'Nool',
  dessinGomme: 'Kustutuskumm',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Punane',
  couleurNoir: 'Must',
  couleurBlanc: 'Valge',
  couleurGris: 'Hall',
  couleurGrisClair: 'Helehall',

  // shared/backdrop.ts
  fondCraie: 'Kriit',
  fondPapier: 'Paber',
  fondArdoise: 'Kiltkivi',
  fondBraise: 'Hõõg',
  fondTrame: 'Kude',
  fondCiel: 'Taevas',
  fondAcier: 'Teras',
  fondPeche: 'Virsik',
  fondNuit: 'Öö',

  // shared/bubble.ts
  formeRond: 'Ümar',
  formeCarre: 'Ruut',
  formePaysage: 'Rõhtne',
  formePortrait: 'Püstine',
  filtreAucun: 'Puudub',
  filtreLumineux: 'Hele',
  filtreChaud: 'Soe',
  filtreFroid: 'Jahe',
  filtreNoirEtBlanc: 'Mustvalge',

  // shared/titles.ts
  titreEnregistrement: 'Lindistus {date} kell {time}',

  // shared/brand.ts
  mentionCredit: 'Looja: Sargo Digital',
  mentionAppel: 'Laadi oma tasuta alla',

  // shared/chapters.ts
  repere: 'Marker {n}',
  chapitreSansTitre: 'Pealkirjata',
  chapitreIntroduction: 'Sissejuhatus',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Prantsuse',
  langueEn: 'Inglise',
  langueEs: 'Hispaania',
  langueDe: 'Saksa',
  langueIt: 'Itaalia',
  languePt: 'Portugali',
  langueNl: 'Hollandi',
  langueAr: 'Araabia',
} satisfies Catalog['commun']
