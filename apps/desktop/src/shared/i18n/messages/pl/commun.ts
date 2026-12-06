import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Brak',
  flouZones: {
    one: '{count} obszar',
    few: '{count} obszary',
    many: '{count} obszarów',
    other: '{count} obszaru',
  },

  // shared/share.ts
  nomVideoDefaut: 'Film',
  fichierExtrait: 'fragment',
  fichierCarre: 'kwadrat',
  fichierSousTitres: 'napisy',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Zaznaczanie',
  outilFleche: 'Strzałka',
  outilCadre: 'Ramka',
  outilTexte: 'Tekst',
  outilNumero: 'Numer',
  outilFlou: 'Rozmycie',
  outilSurligner: 'Zakreślacz',
  couleurCaptureRouge: 'czerwony',
  couleurCaptureBleu: 'niebieski',
  couleurCaptureJaune: 'żółty',
  couleurCaptureNoir: 'czarny',
  annotationFleche: 'Strzałka',
  annotationCadre: 'Ramka',
  annotationRectangle: 'Prostokąt',
  annotationSurlignage: 'Zakreślenie',
  annotationSurligneur: 'Zakreślacz',
  annotationZoneMasquee: 'Ukryty obszar',
  annotationFlouDetail: 'Rozmycie · nieczytelne na wyeksportowanym obrazie',
  annotationTexteVide: 'Pusty tekst',
  annotationTexte: 'Tekst',
  annotationNumeroTitre: 'Numer {n}',
  annotationNumero: 'Numer',
  titreCapture: 'Zrzut ekranu {date} o {time}',

  // shared/drawing.ts
  dessinStylo: 'Pióro',
  dessinFleche: 'Strzałka',
  dessinGomme: 'Gumka',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Czerwony',
  couleurNoir: 'Czarny',
  couleurBlanc: 'Biały',
  couleurGris: 'Szary',
  couleurGrisClair: 'Jasnoszary',

  // shared/backdrop.ts
  fondCraie: 'Kreda',
  fondPapier: 'Papier',
  fondArdoise: 'Łupek',
  fondBraise: 'Żar',
  fondTrame: 'Splot',
  fondCiel: 'Niebo',
  fondAcier: 'Stal',
  fondPeche: 'Brzoskwinia',
  fondNuit: 'Noc',

  // shared/bubble.ts
  formeRond: 'Okrągły',
  formeCarre: 'Kwadratowy',
  formePaysage: 'Poziomy',
  formePortrait: 'Pionowy',
  filtreAucun: 'Brak',
  filtreLumineux: 'Jasny',
  filtreChaud: 'Ciepły',
  filtreFroid: 'Chłodny',
  filtreNoirEtBlanc: 'Czarno-biały',

  // shared/titles.ts
  titreEnregistrement: 'Nagranie {date} o {time}',

  // shared/brand.ts
  mentionCredit: 'Stworzone przez Sargo Digital',
  mentionAppel: 'Pobierz za darmo',

  // shared/chapters.ts
  repere: 'Znacznik {n}',
  chapitreSansTitre: 'Bez tytułu',
  chapitreIntroduction: 'Wprowadzenie',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Francuski',
  langueEn: 'Angielski',
  langueEs: 'Hiszpański',
  langueDe: 'Niemiecki',
  langueIt: 'Włoski',
  languePt: 'Portugalski',
  langueNl: 'Niderlandzki',
  langueAr: 'Arabski',
} satisfies Catalog['commun']
