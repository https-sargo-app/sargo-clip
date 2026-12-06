import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Geen',
  flouZones: { one: '{count} gebied', other: '{count} gebieden' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'fragment',
  fichierCarre: 'vierkant',
  fichierSousTitres: 'ondertitels',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Selectie',
  outilFleche: 'Pijl',
  outilCadre: 'Kader',
  outilTexte: 'Tekst',
  outilNumero: 'Nummer',
  outilFlou: 'Vervagen',
  outilSurligner: 'Accentueren',
  couleurCaptureRouge: 'rood',
  couleurCaptureBleu: 'blauw',
  couleurCaptureJaune: 'geel',
  couleurCaptureNoir: 'zwart',
  annotationFleche: 'Pijl',
  annotationCadre: 'Kader',
  annotationRectangle: 'Rechthoek',
  annotationSurlignage: 'Accentuering',
  annotationSurligneur: 'Markeerstift',
  annotationZoneMasquee: 'Verborgen gebied',
  annotationFlouDetail: 'Vervaging · onleesbaar in de geëxporteerde afbeelding',
  annotationTexteVide: 'Lege tekst',
  annotationTexte: 'Tekst',
  annotationNumeroTitre: 'Nummer {n}',
  annotationNumero: 'Nummer',
  titreCapture: 'Schermafbeelding {date} om {time}',

  // shared/drawing.ts
  dessinStylo: 'Pen',
  dessinFleche: 'Pijl',
  dessinGomme: 'Gum',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Rood',
  couleurNoir: 'Zwart',
  couleurBlanc: 'Wit',
  couleurGris: 'Grijs',
  couleurGrisClair: 'Lichtgrijs',

  // shared/backdrop.ts
  fondCraie: 'Krijt',
  fondPapier: 'Papier',
  fondArdoise: 'Leisteen',
  fondBraise: 'Gloed',
  fondTrame: 'Raster',
  fondCiel: 'Lucht',
  fondAcier: 'Staal',
  fondPeche: 'Perzik',
  fondNuit: 'Nacht',

  // shared/bubble.ts
  formeRond: 'Rond',
  formeCarre: 'Vierkant',
  formePaysage: 'Liggend',
  formePortrait: 'Staand',
  filtreAucun: 'Geen',
  filtreLumineux: 'Helder',
  filtreChaud: 'Warm',
  filtreFroid: 'Koel',
  filtreNoirEtBlanc: 'Zwart-wit',

  // shared/titles.ts
  titreEnregistrement: 'Opname {date} om {time}',

  // shared/brand.ts
  mentionCredit: 'Gemaakt door Sargo Digital',
  mentionAppel: 'Download de jouwe gratis',

  // shared/chapters.ts
  repere: 'Markering {n}',
  chapitreSansTitre: 'Naamloos',
  chapitreIntroduction: 'Inleiding',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Frans',
  langueEn: 'Engels',
  langueEs: 'Spaans',
  langueDe: 'Duits',
  langueIt: 'Italiaans',
  languePt: 'Portugees',
  langueNl: 'Nederlands',
  langueAr: 'Arabisch',
} satisfies Catalog['commun']
