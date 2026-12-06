import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Ingen',
  flouZones: { one: '{count} område', other: '{count} områder' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'utdrag',
  fichierCarre: 'kvadrat',
  fichierSousTitres: 'undertekster',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} kB',

  // shared/capture.ts
  outilSelection: 'Velg',
  outilFleche: 'Pil',
  outilCadre: 'Ramme',
  outilTexte: 'Tekst',
  outilNumero: 'Nummer',
  outilFlou: 'Sløring',
  outilSurligner: 'Uthev',
  couleurCaptureRouge: 'rød',
  couleurCaptureBleu: 'blå',
  couleurCaptureJaune: 'gul',
  couleurCaptureNoir: 'svart',
  annotationFleche: 'Pil',
  annotationCadre: 'Ramme',
  annotationRectangle: 'Rektangel',
  annotationSurlignage: 'Utheving',
  annotationSurligneur: 'Merkepenn',
  annotationZoneMasquee: 'Skjult område',
  annotationFlouDetail: 'Sløring · uleselig i det eksporterte bildet',
  annotationTexteVide: 'Tom tekst',
  annotationTexte: 'Tekst',
  annotationNumeroTitre: 'Nummer {n}',
  annotationNumero: 'Nummer',
  titreCapture: 'Skjermbilde {date} kl. {time}',

  // shared/drawing.ts
  dessinStylo: 'Penn',
  dessinFleche: 'Pil',
  dessinGomme: 'Viskelær',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Rød',
  couleurNoir: 'Svart',
  couleurBlanc: 'Hvit',
  couleurGris: 'Grå',
  couleurGrisClair: 'Lysegrå',

  // shared/backdrop.ts
  fondCraie: 'Kritt',
  fondPapier: 'Papir',
  fondArdoise: 'Skifer',
  fondBraise: 'Glør',
  fondTrame: 'Vev',
  fondCiel: 'Himmel',
  fondAcier: 'Stål',
  fondPeche: 'Fersken',
  fondNuit: 'Natt',

  // shared/bubble.ts
  formeRond: 'Rund',
  formeCarre: 'Kvadrat',
  formePaysage: 'Liggende',
  formePortrait: 'Stående',
  filtreAucun: 'Ingen',
  filtreLumineux: 'Lys',
  filtreChaud: 'Varm',
  filtreFroid: 'Kald',
  filtreNoirEtBlanc: 'Svart-hvitt',

  // shared/titles.ts
  titreEnregistrement: 'Opptak {date} kl. {time}',

  // shared/brand.ts
  mentionCredit: 'Laget av Sargo Digital',
  mentionAppel: 'Last ned din egen gratis',

  // shared/chapters.ts
  repere: 'Markør {n}',
  chapitreSansTitre: 'Uten tittel',
  chapitreIntroduction: 'Introduksjon',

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
