import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Nijedno',
  flouZones: { one: '{count} područje', few: '{count} područja', other: '{count} područja' },

  // shared/share.ts
  nomVideoDefaut: 'Videozapis',
  fichierExtrait: 'isječak',
  fichierCarre: 'kvadrat',
  fichierSousTitres: 'titlovi',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Odabir',
  outilFleche: 'Strelica',
  outilCadre: 'Okvir',
  outilTexte: 'Tekst',
  outilNumero: 'Broj',
  outilFlou: 'Zamućenje',
  outilSurligner: 'Isticanje',
  couleurCaptureRouge: 'crvena',
  couleurCaptureBleu: 'plava',
  couleurCaptureJaune: 'žuta',
  couleurCaptureNoir: 'crna',
  annotationFleche: 'Strelica',
  annotationCadre: 'Okvir',
  annotationRectangle: 'Pravokutnik',
  annotationSurlignage: 'Isticanje',
  annotationSurligneur: 'Označivač',
  annotationZoneMasquee: 'Skriveno područje',
  annotationFlouDetail: 'Zamućenje · nečitljivo na izvezenoj slici',
  annotationTexteVide: 'Prazan tekst',
  annotationTexte: 'Tekst',
  annotationNumeroTitre: 'Broj {n}',
  annotationNumero: 'Broj',
  titreCapture: 'Snimka zaslona {date} u {time}',

  // shared/drawing.ts
  dessinStylo: 'Olovka',
  dessinFleche: 'Strelica',
  dessinGomme: 'Gumica',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Crvena',
  couleurNoir: 'Crna',
  couleurBlanc: 'Bijela',
  couleurGris: 'Siva',
  couleurGrisClair: 'Svijetlosiva',

  // shared/backdrop.ts
  fondCraie: 'Kreda',
  fondPapier: 'Papir',
  fondArdoise: 'Škriljevac',
  fondBraise: 'Žar',
  fondTrame: 'Tkanje',
  fondCiel: 'Nebo',
  fondAcier: 'Čelik',
  fondPeche: 'Breskva',
  fondNuit: 'Noć',

  // shared/bubble.ts
  formeRond: 'Krug',
  formeCarre: 'Kvadrat',
  formePaysage: 'Položeno',
  formePortrait: 'Uspravno',
  filtreAucun: 'Nijedan',
  filtreLumineux: 'Svijetlo',
  filtreChaud: 'Toplo',
  filtreFroid: 'Hladno',
  filtreNoirEtBlanc: 'Crno-bijelo',

  // shared/titles.ts
  titreEnregistrement: 'Snimka {date} u {time}',

  // shared/brand.ts
  mentionCredit: 'Izradio Sargo Digital',
  mentionAppel: 'Preuzmite svoj besplatno',

  // shared/chapters.ts
  repere: 'Marker {n}',
  chapitreSansTitre: 'Bez naslova',
  chapitreIntroduction: 'Uvod',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Francuski',
  langueEn: 'Engleski',
  langueEs: 'Španjolski',
  langueDe: 'Njemački',
  langueIt: 'Talijanski',
  languePt: 'Portugalski',
  langueNl: 'Nizozemski',
  langueAr: 'Arapski',
} satisfies Catalog['commun']
