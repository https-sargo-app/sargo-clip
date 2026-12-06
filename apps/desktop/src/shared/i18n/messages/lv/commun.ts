import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Nav',
  flouZones: { zero: '{count} apgabalu', one: '{count} apgabals', other: '{count} apgabali' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'fragments',
  fichierCarre: 'kvadrāts',
  fichierSousTitres: 'subtitri',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Atlasīt',
  outilFleche: 'Bultiņa',
  outilCadre: 'Rāmis',
  outilTexte: 'Teksts',
  outilNumero: 'Numurs',
  outilFlou: 'Izplūdums',
  outilSurligner: 'Izcelt',
  couleurCaptureRouge: 'sarkana',
  couleurCaptureBleu: 'zila',
  couleurCaptureJaune: 'dzeltena',
  couleurCaptureNoir: 'melna',
  annotationFleche: 'Bultiņa',
  annotationCadre: 'Rāmis',
  annotationRectangle: 'Taisnstūris',
  annotationSurlignage: 'Izcēlums',
  annotationSurligneur: 'Marķieris',
  annotationZoneMasquee: 'Paslēpts apgabals',
  annotationFlouDetail: 'Izplūdums · nesalasāms eksportētajā attēlā',
  annotationTexteVide: 'Tukšs teksts',
  annotationTexte: 'Teksts',
  annotationNumeroTitre: 'Numurs {n}',
  annotationNumero: 'Numurs',
  titreCapture: 'Ekrānuzņēmums {date} plkst. {time}',

  // shared/drawing.ts
  dessinStylo: 'Pildspalva',
  dessinFleche: 'Bultiņa',
  dessinGomme: 'Dzēšgumija',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Sarkana',
  couleurNoir: 'Melna',
  couleurBlanc: 'Balta',
  couleurGris: 'Pelēka',
  couleurGrisClair: 'Gaiši pelēka',

  // shared/backdrop.ts
  fondCraie: 'Krīts',
  fondPapier: 'Papīrs',
  fondArdoise: 'Slāneklis',
  fondBraise: 'Kvēle',
  fondTrame: 'Pinums',
  fondCiel: 'Debesis',
  fondAcier: 'Tērauds',
  fondPeche: 'Persiks',
  fondNuit: 'Nakts',

  // shared/bubble.ts
  formeRond: 'Apaļa',
  formeCarre: 'Kvadrāts',
  formePaysage: 'Ainava',
  formePortrait: 'Portrets',
  filtreAucun: 'Nav',
  filtreLumineux: 'Gaišs',
  filtreChaud: 'Silts',
  filtreFroid: 'Vēss',
  filtreNoirEtBlanc: 'Melnbalts',

  // shared/titles.ts
  titreEnregistrement: 'Ieraksts {date} plkst. {time}',

  // shared/brand.ts
  mentionCredit: 'Izveidojis Sargo Digital',
  mentionAppel: 'Lejupielādējiet savu bez maksas',

  // shared/chapters.ts
  repere: 'Atzīme {n}',
  chapitreSansTitre: 'Bez nosaukuma',
  chapitreIntroduction: 'Ievads',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Franču',
  langueEn: 'Angļu',
  langueEs: 'Spāņu',
  langueDe: 'Vācu',
  langueIt: 'Itāļu',
  languePt: 'Portugāļu',
  langueNl: 'Holandiešu',
  langueAr: 'Arābu',
} satisfies Catalog['commun']
