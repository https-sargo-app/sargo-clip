import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Niciuna',
  flouZones: { one: '{count} zonă', few: '{count} zone', other: '{count} de zone' },

  // shared/share.ts
  nomVideoDefaut: 'Videoclip',
  fichierExtrait: 'extras',
  fichierCarre: 'pătrat',
  fichierSousTitres: 'subtitrări',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Selecție',
  outilFleche: 'Săgeată',
  outilCadre: 'Cadru',
  outilTexte: 'Text',
  outilNumero: 'Număr',
  outilFlou: 'Estompare',
  outilSurligner: 'Evidențiere',
  couleurCaptureRouge: 'roșu',
  couleurCaptureBleu: 'albastru',
  couleurCaptureJaune: 'galben',
  couleurCaptureNoir: 'negru',
  annotationFleche: 'Săgeată',
  annotationCadre: 'Cadru',
  annotationRectangle: 'Dreptunghi',
  annotationSurlignage: 'Evidențiere',
  annotationSurligneur: 'Evidențiator',
  annotationZoneMasquee: 'Zonă ascunsă',
  annotationFlouDetail: 'Estompare · ilizibil în imaginea exportată',
  annotationTexteVide: 'Text gol',
  annotationTexte: 'Text',
  annotationNumeroTitre: 'Numărul {n}',
  annotationNumero: 'Număr',
  titreCapture: 'Captură din {date}, ora {time}',

  // shared/drawing.ts
  dessinStylo: 'Stilou',
  dessinFleche: 'Săgeată',
  dessinGomme: 'Radieră',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Roșu',
  couleurNoir: 'Negru',
  couleurBlanc: 'Alb',
  couleurGris: 'Gri',
  couleurGrisClair: 'Gri deschis',

  // shared/backdrop.ts
  fondCraie: 'Cretă',
  fondPapier: 'Hârtie',
  fondArdoise: 'Ardezie',
  fondBraise: 'Jar',
  fondTrame: 'Țesătură',
  fondCiel: 'Cer',
  fondAcier: 'Oțel',
  fondPeche: 'Piersică',
  fondNuit: 'Noapte',

  // shared/bubble.ts
  formeRond: 'Rotund',
  formeCarre: 'Pătrat',
  formePaysage: 'Peisaj',
  formePortrait: 'Portret',
  filtreAucun: 'Niciunul',
  filtreLumineux: 'Luminos',
  filtreChaud: 'Cald',
  filtreFroid: 'Rece',
  filtreNoirEtBlanc: 'Alb-negru',

  // shared/titles.ts
  titreEnregistrement: 'Înregistrare din {date}, ora {time}',

  // shared/brand.ts
  mentionCredit: 'Creat de Sargo Digital',
  mentionAppel: 'Obțineți-l gratuit',

  // shared/chapters.ts
  repere: 'Marcaj {n}',
  chapitreSansTitre: 'Fără titlu',
  chapitreIntroduction: 'Introducere',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Franceză',
  langueEn: 'Engleză',
  langueEs: 'Spaniolă',
  langueDe: 'Germană',
  langueIt: 'Italiană',
  languePt: 'Portugheză',
  langueNl: 'Neerlandeză',
  langueAr: 'Arabă',
} satisfies Catalog['commun']
