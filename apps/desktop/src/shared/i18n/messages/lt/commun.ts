import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Nėra',
  flouZones: {
    one: '{count} sritis',
    few: '{count} sritys',
    many: '{count} srities',
    other: '{count} sričių',
  },

  // shared/share.ts
  nomVideoDefaut: 'Vaizdo įrašas',
  fichierExtrait: 'ištrauka',
  fichierCarre: 'kvadratas',
  fichierSousTitres: 'subtitrai',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Žymėjimas',
  outilFleche: 'Rodyklė',
  outilCadre: 'Rėmelis',
  outilTexte: 'Tekstas',
  outilNumero: 'Numeris',
  outilFlou: 'Suliejimas',
  outilSurligner: 'Paryškinimas',
  couleurCaptureRouge: 'raudona',
  couleurCaptureBleu: 'mėlyna',
  couleurCaptureJaune: 'geltona',
  couleurCaptureNoir: 'juoda',
  annotationFleche: 'Rodyklė',
  annotationCadre: 'Rėmelis',
  annotationRectangle: 'Stačiakampis',
  annotationSurlignage: 'Paryškinimas',
  annotationSurligneur: 'Paryškiklis',
  annotationZoneMasquee: 'Paslėpta sritis',
  annotationFlouDetail: 'Suliejimas · neįskaitoma eksportuotame vaizde',
  annotationTexteVide: 'Tuščias tekstas',
  annotationTexte: 'Tekstas',
  annotationNumeroTitre: 'Numeris {n}',
  annotationNumero: 'Numeris',
  titreCapture: 'Ekrano kopija {date} {time}',

  // shared/drawing.ts
  dessinStylo: 'Rašiklis',
  dessinFleche: 'Rodyklė',
  dessinGomme: 'Trintukas',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Raudona',
  couleurNoir: 'Juoda',
  couleurBlanc: 'Balta',
  couleurGris: 'Pilka',
  couleurGrisClair: 'Šviesiai pilka',

  // shared/backdrop.ts
  fondCraie: 'Kreida',
  fondPapier: 'Popierius',
  fondArdoise: 'Skalūnas',
  fondBraise: 'Žarija',
  fondTrame: 'Pynė',
  fondCiel: 'Dangus',
  fondAcier: 'Plienas',
  fondPeche: 'Persikas',
  fondNuit: 'Naktis',

  // shared/bubble.ts
  formeRond: 'Apskritimas',
  formeCarre: 'Kvadratas',
  formePaysage: 'Gulsčias',
  formePortrait: 'Stačias',
  filtreAucun: 'Nėra',
  filtreLumineux: 'Šviesus',
  filtreChaud: 'Šiltas',
  filtreFroid: 'Šaltas',
  filtreNoirEtBlanc: 'Nespalvotas',

  // shared/titles.ts
  titreEnregistrement: 'Įrašas {date} {time}',

  // shared/brand.ts
  mentionCredit: 'Sukūrė Sargo Digital',
  mentionAppel: 'Atsisiųskite savo nemokamai',

  // shared/chapters.ts
  repere: 'Žymeklis {n}',
  chapitreSansTitre: 'Be pavadinimo',
  chapitreIntroduction: 'Įžanga',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Prancūzų',
  langueEn: 'Anglų',
  langueEs: 'Ispanų',
  langueDe: 'Vokiečių',
  langueIt: 'Italų',
  languePt: 'Portugalų',
  langueNl: 'Nyderlandų',
  langueAr: 'Arabų',
} satisfies Catalog['commun']
