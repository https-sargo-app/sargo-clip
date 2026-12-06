import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Ingen',
  flouZones: { one: '{count} område', other: '{count} områder' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'klip',
  fichierCarre: 'kvadratisk',
  fichierSousTitres: 'undertekster',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Markering',
  outilFleche: 'Pil',
  outilCadre: 'Ramme',
  outilTexte: 'Tekst',
  outilNumero: 'Nummer',
  outilFlou: 'Sløring',
  outilSurligner: 'Fremhæv',
  couleurCaptureRouge: 'rød',
  couleurCaptureBleu: 'blå',
  couleurCaptureJaune: 'gul',
  couleurCaptureNoir: 'sort',
  annotationFleche: 'Pil',
  annotationCadre: 'Ramme',
  annotationRectangle: 'Rektangel',
  annotationSurlignage: 'Fremhævning',
  annotationSurligneur: 'Overstregningspen',
  annotationZoneMasquee: 'Skjult område',
  annotationFlouDetail: 'Sløring · ulæselig i det eksporterede billede',
  annotationTexteVide: 'Tom tekst',
  annotationTexte: 'Tekst',
  annotationNumeroTitre: 'Nummer {n}',
  annotationNumero: 'Nummer',
  titreCapture: 'Skærmbillede {date} kl. {time}',

  // shared/drawing.ts
  dessinStylo: 'Pen',
  dessinFleche: 'Pil',
  dessinGomme: 'Viskelæder',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Rød',
  couleurNoir: 'Sort',
  couleurBlanc: 'Hvid',
  couleurGris: 'Grå',
  couleurGrisClair: 'Lysegrå',

  // shared/backdrop.ts
  fondCraie: 'Kridt',
  fondPapier: 'Papir',
  fondArdoise: 'Skifer',
  fondBraise: 'Glød',
  fondTrame: 'Raster',
  fondCiel: 'Himmel',
  fondAcier: 'Stål',
  fondPeche: 'Fersken',
  fondNuit: 'Nat',

  // shared/bubble.ts
  formeRond: 'Rund',
  formeCarre: 'Kvadrat',
  formePaysage: 'Liggende',
  formePortrait: 'Stående',
  filtreAucun: 'Intet',
  filtreLumineux: 'Lys',
  filtreChaud: 'Varm',
  filtreFroid: 'Kold',
  filtreNoirEtBlanc: 'Sort-hvid',

  // shared/titles.ts
  titreEnregistrement: 'Optagelse {date} kl. {time}',

  // shared/brand.ts
  mentionCredit: 'Lavet af Sargo Digital',
  mentionAppel: 'Hent din egen gratis',

  // shared/chapters.ts
  repere: 'Markør {n}',
  chapitreSansTitre: 'Uden titel',
  chapitreIntroduction: 'Introduktion',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Fransk',
  langueEn: 'Engelsk',
  langueEs: 'Spansk',
  langueDe: 'Tysk',
  langueIt: 'Italiensk',
  languePt: 'Portugisisk',
  langueNl: 'Nederlandsk',
  langueAr: 'Arabisk',
} satisfies Catalog['commun']
