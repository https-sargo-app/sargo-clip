import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Keine',
  flouZones: { one: '{count} Bereich', other: '{count} Bereiche' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'Ausschnitt',
  fichierCarre: 'quadratisch',
  fichierSousTitres: 'Untertitel',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Auswahl',
  outilFleche: 'Pfeil',
  outilCadre: 'Rahmen',
  outilTexte: 'Text',
  outilNumero: 'Nummer',
  outilFlou: 'Unschärfe',
  outilSurligner: 'Hervorheben',
  couleurCaptureRouge: 'rot',
  couleurCaptureBleu: 'blau',
  couleurCaptureJaune: 'gelb',
  couleurCaptureNoir: 'schwarz',
  annotationFleche: 'Pfeil',
  annotationCadre: 'Rahmen',
  annotationRectangle: 'Rechteck',
  annotationSurlignage: 'Hervorhebung',
  annotationSurligneur: 'Textmarker',
  annotationZoneMasquee: 'Verdeckter Bereich',
  annotationFlouDetail: 'Unschärfe · im exportierten Bild unlesbar',
  annotationTexteVide: 'Leerer Text',
  annotationTexte: 'Text',
  annotationNumeroTitre: 'Nummer {n}',
  annotationNumero: 'Nummer',
  titreCapture: 'Screenshot vom {date} um {time}',

  // shared/drawing.ts
  dessinStylo: 'Stift',
  dessinFleche: 'Pfeil',
  dessinGomme: 'Radierer',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Rot',
  couleurNoir: 'Schwarz',
  couleurBlanc: 'Weiß',
  couleurGris: 'Grau',
  couleurGrisClair: 'Hellgrau',

  // shared/backdrop.ts
  fondCraie: 'Kreide',
  fondPapier: 'Papier',
  fondArdoise: 'Schiefer',
  fondBraise: 'Glut',
  fondTrame: 'Raster',
  fondCiel: 'Himmel',
  fondAcier: 'Stahl',
  fondPeche: 'Pfirsich',
  fondNuit: 'Nacht',

  // shared/bubble.ts
  formeRond: 'Rund',
  formeCarre: 'Quadrat',
  formePaysage: 'Querformat',
  formePortrait: 'Hochformat',
  filtreAucun: 'Keiner',
  filtreLumineux: 'Hell',
  filtreChaud: 'Warm',
  filtreFroid: 'Kühl',
  filtreNoirEtBlanc: 'Schwarzweiß',

  // shared/titles.ts
  titreEnregistrement: 'Aufnahme vom {date} um {time}',

  // shared/brand.ts
  mentionCredit: 'Erstellt von Sargo Digital',
  mentionAppel: 'Jetzt kostenlos herunterladen',

  // shared/chapters.ts
  repere: 'Markierung {n}',
  chapitreSansTitre: 'Ohne Titel',
  chapitreIntroduction: 'Einleitung',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Französisch',
  langueEn: 'Englisch',
  langueEs: 'Spanisch',
  langueDe: 'Deutsch',
  langueIt: 'Italienisch',
  languePt: 'Portugiesisch',
  langueNl: 'Niederländisch',
  langueAr: 'Arabisch',
} satisfies Catalog['commun']
