import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'None',
  flouZones: { one: '{count} area', other: '{count} areas' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'clip',
  fichierCarre: 'square',
  fichierSousTitres: 'captions',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Select',
  outilFleche: 'Arrow',
  outilCadre: 'Box',
  outilTexte: 'Text',
  outilNumero: 'Number',
  outilFlou: 'Blur',
  outilSurligner: 'Highlight',
  couleurCaptureRouge: 'red',
  couleurCaptureBleu: 'blue',
  couleurCaptureJaune: 'yellow',
  couleurCaptureNoir: 'black',
  annotationFleche: 'Arrow',
  annotationCadre: 'Box',
  annotationRectangle: 'Rectangle',
  annotationSurlignage: 'Highlight',
  annotationSurligneur: 'Highlighter',
  annotationZoneMasquee: 'Hidden area',
  annotationFlouDetail: 'Blur · unreadable in the exported image',
  annotationTexteVide: 'Empty text',
  annotationTexte: 'Text',
  annotationNumeroTitre: 'Number {n}',
  annotationNumero: 'Number',
  titreCapture: 'Screenshot {date} at {time}',

  // shared/drawing.ts
  dessinStylo: 'Pen',
  dessinFleche: 'Arrow',
  dessinGomme: 'Eraser',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Red',
  couleurNoir: 'Black',
  couleurBlanc: 'White',
  couleurGris: 'Gray',
  couleurGrisClair: 'Light gray',

  // shared/backdrop.ts
  fondCraie: 'Chalk',
  fondPapier: 'Paper',
  fondArdoise: 'Slate',
  fondBraise: 'Ember',
  fondTrame: 'Weave',
  fondCiel: 'Sky',
  fondAcier: 'Steel',
  fondPeche: 'Peach',
  fondNuit: 'Night',

  // shared/bubble.ts
  formeRond: 'Round',
  formeCarre: 'Square',
  formePaysage: 'Landscape',
  formePortrait: 'Portrait',
  filtreAucun: 'None',
  filtreLumineux: 'Bright',
  filtreChaud: 'Warm',
  filtreFroid: 'Cool',
  filtreNoirEtBlanc: 'Black and white',

  // shared/titles.ts
  titreEnregistrement: 'Recording {date} at {time}',

  // shared/brand.ts
  mentionCredit: 'Created by Sargo Digital',
  mentionAppel: 'Get yours for free',

  // shared/chapters.ts
  repere: 'Marker {n}',
  chapitreSansTitre: 'Untitled',
  chapitreIntroduction: 'Introduction',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'French',
  langueEn: 'English',
  langueEs: 'Spanish',
  langueDe: 'German',
  langueIt: 'Italian',
  languePt: 'Portuguese',
  langueNl: 'Dutch',
  langueAr: 'Arabic',
} satisfies Catalog['commun']
