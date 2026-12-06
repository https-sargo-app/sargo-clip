import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Brez',
  flouZones: {
    one: '{count} območje',
    two: '{count} območji',
    few: '{count} območja',
    other: '{count} območij',
  },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'izrezek',
  fichierCarre: 'kvadrat',
  fichierSousTitres: 'podnapisi',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Izbor',
  outilFleche: 'Puščica',
  outilCadre: 'Okvir',
  outilTexte: 'Besedilo',
  outilNumero: 'Številka',
  outilFlou: 'Zameglitev',
  outilSurligner: 'Označi',
  couleurCaptureRouge: 'rdeča',
  couleurCaptureBleu: 'modra',
  couleurCaptureJaune: 'rumena',
  couleurCaptureNoir: 'črna',
  annotationFleche: 'Puščica',
  annotationCadre: 'Okvir',
  annotationRectangle: 'Pravokotnik',
  annotationSurlignage: 'Označitev',
  annotationSurligneur: 'Označevalnik',
  annotationZoneMasquee: 'Skrito območje',
  annotationFlouDetail: 'Zameglitev · na izvoženi sliki neberljivo',
  annotationTexteVide: 'Prazno besedilo',
  annotationTexte: 'Besedilo',
  annotationNumeroTitre: 'Številka {n}',
  annotationNumero: 'Številka',
  titreCapture: 'Posnetek zaslona {date} ob {time}',

  // shared/drawing.ts
  dessinStylo: 'Pero',
  dessinFleche: 'Puščica',
  dessinGomme: 'Radirka',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Rdeča',
  couleurNoir: 'Črna',
  couleurBlanc: 'Bela',
  couleurGris: 'Siva',
  couleurGrisClair: 'Svetlo siva',

  // shared/backdrop.ts
  fondCraie: 'Kreda',
  fondPapier: 'Papir',
  fondArdoise: 'Skrilavec',
  fondBraise: 'Žerjavica',
  fondTrame: 'Tkanina',
  fondCiel: 'Nebo',
  fondAcier: 'Jeklo',
  fondPeche: 'Breskev',
  fondNuit: 'Noč',

  // shared/bubble.ts
  formeRond: 'Okrogla',
  formeCarre: 'Kvadratna',
  formePaysage: 'Ležeča',
  formePortrait: 'Pokončna',
  filtreAucun: 'Brez',
  filtreLumineux: 'Svetel',
  filtreChaud: 'Topel',
  filtreFroid: 'Hladen',
  filtreNoirEtBlanc: 'Črno-bel',

  // shared/titles.ts
  titreEnregistrement: 'Posnetek {date} ob {time}',

  // shared/brand.ts
  mentionCredit: 'Ustvaril Sargo Digital',
  mentionAppel: 'Prenesite si ga brezplačno',

  // shared/chapters.ts
  repere: 'Zaznamek {n}',
  chapitreSansTitre: 'Brez naslova',
  chapitreIntroduction: 'Uvod',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Francoščina',
  langueEn: 'Angleščina',
  langueEs: 'Španščina',
  langueDe: 'Nemščina',
  langueIt: 'Italijanščina',
  languePt: 'Portugalščina',
  langueNl: 'Nizozemščina',
  langueAr: 'Arabščina',
} satisfies Catalog['commun']
