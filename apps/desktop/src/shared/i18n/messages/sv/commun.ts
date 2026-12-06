import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Inga',
  flouZones: { one: '{count} område', other: '{count} områden' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'klipp',
  fichierCarre: 'kvadratisk',
  fichierSousTitres: 'undertexter',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Markering',
  outilFleche: 'Pil',
  outilCadre: 'Ram',
  outilTexte: 'Text',
  outilNumero: 'Nummer',
  outilFlou: 'Oskärpa',
  outilSurligner: 'Framhäv',
  couleurCaptureRouge: 'röd',
  couleurCaptureBleu: 'blå',
  couleurCaptureJaune: 'gul',
  couleurCaptureNoir: 'svart',
  annotationFleche: 'Pil',
  annotationCadre: 'Ram',
  annotationRectangle: 'Rektangel',
  annotationSurlignage: 'Framhävning',
  annotationSurligneur: 'Märkpenna',
  annotationZoneMasquee: 'Dolt område',
  annotationFlouDetail: 'Oskärpa · oläslig i den exporterade bilden',
  annotationTexteVide: 'Tom text',
  annotationTexte: 'Text',
  annotationNumeroTitre: 'Nummer {n}',
  annotationNumero: 'Nummer',
  titreCapture: 'Skärmbild {date} kl. {time}',

  // shared/drawing.ts
  dessinStylo: 'Penna',
  dessinFleche: 'Pil',
  dessinGomme: 'Suddgummi',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Röd',
  couleurNoir: 'Svart',
  couleurBlanc: 'Vit',
  couleurGris: 'Grå',
  couleurGrisClair: 'Ljusgrå',

  // shared/backdrop.ts
  fondCraie: 'Krita',
  fondPapier: 'Papper',
  fondArdoise: 'Skiffer',
  fondBraise: 'Glöd',
  fondTrame: 'Raster',
  fondCiel: 'Himmel',
  fondAcier: 'Stål',
  fondPeche: 'Persika',
  fondNuit: 'Natt',

  // shared/bubble.ts
  formeRond: 'Rund',
  formeCarre: 'Kvadrat',
  formePaysage: 'Liggande',
  formePortrait: 'Stående',
  filtreAucun: 'Inget',
  filtreLumineux: 'Ljus',
  filtreChaud: 'Varm',
  filtreFroid: 'Kall',
  filtreNoirEtBlanc: 'Svartvit',

  // shared/titles.ts
  titreEnregistrement: 'Inspelning {date} kl. {time}',

  // shared/brand.ts
  mentionCredit: 'Skapad av Sargo Digital',
  mentionAppel: 'Hämta din egen gratis',

  // shared/chapters.ts
  repere: 'Markör {n}',
  chapitreSansTitre: 'Namnlös',
  chapitreIntroduction: 'Inledning',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Franska',
  langueEn: 'Engelska',
  langueEs: 'Spanska',
  langueDe: 'Tyska',
  langueIt: 'Italienska',
  languePt: 'Portugisiska',
  langueNl: 'Nederländska',
  langueAr: 'Arabiska',
} satisfies Catalog['commun']
