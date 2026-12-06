import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Žiadne',
  flouZones: {
    one: '{count} oblasť',
    few: '{count} oblasti',
    many: '{count} oblasti',
    other: '{count} oblastí',
  },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'ukážka',
  fichierCarre: 'štvorec',
  fichierSousTitres: 'titulky',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Výber',
  outilFleche: 'Šípka',
  outilCadre: 'Rámik',
  outilTexte: 'Text',
  outilNumero: 'Číslo',
  outilFlou: 'Rozmazanie',
  outilSurligner: 'Zvýrazniť',
  couleurCaptureRouge: 'červená',
  couleurCaptureBleu: 'modrá',
  couleurCaptureJaune: 'žltá',
  couleurCaptureNoir: 'čierna',
  annotationFleche: 'Šípka',
  annotationCadre: 'Rámik',
  annotationRectangle: 'Obdĺžnik',
  annotationSurlignage: 'Zvýraznenie',
  annotationSurligneur: 'Zvýrazňovač',
  annotationZoneMasquee: 'Skrytá oblasť',
  annotationFlouDetail: 'Rozmazanie · na exportovanom obrázku nečitateľné',
  annotationTexteVide: 'Prázdny text',
  annotationTexte: 'Text',
  annotationNumeroTitre: 'Číslo {n}',
  annotationNumero: 'Číslo',
  titreCapture: 'Snímka obrazovky {date} o {time}',

  // shared/drawing.ts
  dessinStylo: 'Pero',
  dessinFleche: 'Šípka',
  dessinGomme: 'Guma',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Červená',
  couleurNoir: 'Čierna',
  couleurBlanc: 'Biela',
  couleurGris: 'Sivá',
  couleurGrisClair: 'Svetlosivá',

  // shared/backdrop.ts
  fondCraie: 'Krieda',
  fondPapier: 'Papier',
  fondArdoise: 'Bridlica',
  fondBraise: 'Žiar',
  fondTrame: 'Tkanina',
  fondCiel: 'Obloha',
  fondAcier: 'Oceľ',
  fondPeche: 'Broskyňa',
  fondNuit: 'Noc',

  // shared/bubble.ts
  formeRond: 'Okrúhly',
  formeCarre: 'Štvorcový',
  formePaysage: 'Na šírku',
  formePortrait: 'Na výšku',
  filtreAucun: 'Žiadny',
  filtreLumineux: 'Jasný',
  filtreChaud: 'Teplý',
  filtreFroid: 'Studený',
  filtreNoirEtBlanc: 'Čiernobiely',

  // shared/titles.ts
  titreEnregistrement: 'Nahrávka {date} o {time}',

  // shared/brand.ts
  mentionCredit: 'Vytvorila spoločnosť Sargo Digital',
  mentionAppel: 'Stiahnite si ho zadarmo',

  // shared/chapters.ts
  repere: 'Značka {n}',
  chapitreSansTitre: 'Bez názvu',
  chapitreIntroduction: 'Úvod',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Francúzština',
  langueEn: 'Angličtina',
  langueEs: 'Španielčina',
  langueDe: 'Nemčina',
  langueIt: 'Taliančina',
  languePt: 'Portugalčina',
  langueNl: 'Holandčina',
  langueAr: 'Arabčina',
} satisfies Catalog['commun']
