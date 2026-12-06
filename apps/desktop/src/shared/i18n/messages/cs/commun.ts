import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Žádné',
  flouZones: {
    one: '{count} oblast',
    few: '{count} oblasti',
    many: '{count} oblasti',
    other: '{count} oblastí',
  },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'ukázka',
  fichierCarre: 'čtverec',
  fichierSousTitres: 'titulky',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Výběr',
  outilFleche: 'Šipka',
  outilCadre: 'Rámeček',
  outilTexte: 'Text',
  outilNumero: 'Číslo',
  outilFlou: 'Rozmazání',
  outilSurligner: 'Zvýraznit',
  couleurCaptureRouge: 'červená',
  couleurCaptureBleu: 'modrá',
  couleurCaptureJaune: 'žlutá',
  couleurCaptureNoir: 'černá',
  annotationFleche: 'Šipka',
  annotationCadre: 'Rámeček',
  annotationRectangle: 'Obdélník',
  annotationSurlignage: 'Zvýraznění',
  annotationSurligneur: 'Zvýrazňovač',
  annotationZoneMasquee: 'Skrytá oblast',
  annotationFlouDetail: 'Rozmazání · v exportovaném obrázku nečitelné',
  annotationTexteVide: 'Prázdný text',
  annotationTexte: 'Text',
  annotationNumeroTitre: 'Číslo {n}',
  annotationNumero: 'Číslo',
  titreCapture: 'Snímek obrazovky {date} v {time}',

  // shared/drawing.ts
  dessinStylo: 'Pero',
  dessinFleche: 'Šipka',
  dessinGomme: 'Guma',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Červená',
  couleurNoir: 'Černá',
  couleurBlanc: 'Bílá',
  couleurGris: 'Šedá',
  couleurGrisClair: 'Světle šedá',

  // shared/backdrop.ts
  fondCraie: 'Křída',
  fondPapier: 'Papír',
  fondArdoise: 'Břidlice',
  fondBraise: 'Žár',
  fondTrame: 'Tkanina',
  fondCiel: 'Nebe',
  fondAcier: 'Ocel',
  fondPeche: 'Broskev',
  fondNuit: 'Noc',

  // shared/bubble.ts
  formeRond: 'Kulatý',
  formeCarre: 'Čtvercový',
  formePaysage: 'Na šířku',
  formePortrait: 'Na výšku',
  filtreAucun: 'Žádný',
  filtreLumineux: 'Jasný',
  filtreChaud: 'Teplý',
  filtreFroid: 'Studený',
  filtreNoirEtBlanc: 'Černobílý',

  // shared/titles.ts
  titreEnregistrement: 'Nahrávka {date} v {time}',

  // shared/brand.ts
  mentionCredit: 'Vytvořeno společností Sargo Digital',
  mentionAppel: 'Stáhněte si ho zdarma',

  // shared/chapters.ts
  repere: 'Značka {n}',
  chapitreSansTitre: 'Bez názvu',
  chapitreIntroduction: 'Úvod',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Francouzština',
  langueEn: 'Angličtina',
  langueEs: 'Španělština',
  langueDe: 'Němčina',
  langueIt: 'Italština',
  languePt: 'Portugalština',
  langueNl: 'Nizozemština',
  langueAr: 'Arabština',
} satisfies Catalog['commun']
