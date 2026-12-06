import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Ei mitään',
  flouZones: { one: '{count} alue', other: '{count} aluetta' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'katkelma',
  fichierCarre: 'neliö',
  fichierSousTitres: 'tekstitys',
  tailleGo: '{size} Gt',
  tailleMo: '{size} Mt',

  // shared/settings.ts
  tailleKo: '{size} kt',

  // shared/capture.ts
  outilSelection: 'Valitse',
  outilFleche: 'Nuoli',
  outilCadre: 'Kehys',
  outilTexte: 'Teksti',
  outilNumero: 'Numero',
  outilFlou: 'Sumennus',
  outilSurligner: 'Korosta',
  couleurCaptureRouge: 'punainen',
  couleurCaptureBleu: 'sininen',
  couleurCaptureJaune: 'keltainen',
  couleurCaptureNoir: 'musta',
  annotationFleche: 'Nuoli',
  annotationCadre: 'Kehys',
  annotationRectangle: 'Suorakulmio',
  annotationSurlignage: 'Korostus',
  annotationSurligneur: 'Korostuskynä',
  annotationZoneMasquee: 'Piilotettu alue',
  annotationFlouDetail: 'Sumennus · lukukelvoton viedyssä kuvassa',
  annotationTexteVide: 'Tyhjä teksti',
  annotationTexte: 'Teksti',
  annotationNumeroTitre: 'Numero {n}',
  annotationNumero: 'Numero',
  titreCapture: 'Kuvakaappaus {date} klo {time}',

  // shared/drawing.ts
  dessinStylo: 'Kynä',
  dessinFleche: 'Nuoli',
  dessinGomme: 'Pyyhekumi',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Punainen',
  couleurNoir: 'Musta',
  couleurBlanc: 'Valkoinen',
  couleurGris: 'Harmaa',
  couleurGrisClair: 'Vaaleanharmaa',

  // shared/backdrop.ts
  fondCraie: 'Liitu',
  fondPapier: 'Paperi',
  fondArdoise: 'Liuske',
  fondBraise: 'Hiillos',
  fondTrame: 'Kudos',
  fondCiel: 'Taivas',
  fondAcier: 'Teräs',
  fondPeche: 'Persikka',
  fondNuit: 'Yö',

  // shared/bubble.ts
  formeRond: 'Pyöreä',
  formeCarre: 'Neliö',
  formePaysage: 'Vaaka',
  formePortrait: 'Pysty',
  filtreAucun: 'Ei mitään',
  filtreLumineux: 'Kirkas',
  filtreChaud: 'Lämmin',
  filtreFroid: 'Viileä',
  filtreNoirEtBlanc: 'Mustavalkoinen',

  // shared/titles.ts
  titreEnregistrement: 'Nauhoitus {date} klo {time}',

  // shared/brand.ts
  mentionCredit: 'Luonut Sargo Digital',
  mentionAppel: 'Lataa omasi ilmaiseksi',

  // shared/chapters.ts
  repere: 'Merkki {n}',
  chapitreSansTitre: 'Nimetön',
  chapitreIntroduction: 'Johdanto',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Ranska',
  langueEn: 'Englanti',
  langueEs: 'Espanja',
  langueDe: 'Saksa',
  langueIt: 'Italia',
  languePt: 'Portugali',
  langueNl: 'Hollanti',
  langueAr: 'Arabia',
} satisfies Catalog['commun']
