import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Tiada',
  flouZones: { other: '{count} kawasan' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'petikan',
  fichierCarre: 'segi empat sama',
  fichierSousTitres: 'sari kata',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Pilih',
  outilFleche: 'Anak panah',
  outilCadre: 'Kotak',
  outilTexte: 'Teks',
  outilNumero: 'Nombor',
  outilFlou: 'Kabur',
  outilSurligner: 'Serlah',
  couleurCaptureRouge: 'merah',
  couleurCaptureBleu: 'biru',
  couleurCaptureJaune: 'kuning',
  couleurCaptureNoir: 'hitam',
  annotationFleche: 'Anak panah',
  annotationCadre: 'Kotak',
  annotationRectangle: 'Segi empat tepat',
  annotationSurlignage: 'Serlahan',
  annotationSurligneur: 'Penyerlah',
  annotationZoneMasquee: 'Kawasan tersembunyi',
  annotationFlouDetail: 'Kabur · tidak boleh dibaca pada imej yang dieksport',
  annotationTexteVide: 'Teks kosong',
  annotationTexte: 'Teks',
  annotationNumeroTitre: 'Nombor {n}',
  annotationNumero: 'Nombor',
  titreCapture: 'Tangkapan skrin {date} pada {time}',

  // shared/drawing.ts
  dessinStylo: 'Pen',
  dessinFleche: 'Anak panah',
  dessinGomme: 'Pemadam',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Merah',
  couleurNoir: 'Hitam',
  couleurBlanc: 'Putih',
  couleurGris: 'Kelabu',
  couleurGrisClair: 'Kelabu cerah',

  // shared/backdrop.ts
  fondCraie: 'Kapur',
  fondPapier: 'Kertas',
  fondArdoise: 'Batu loh',
  fondBraise: 'Bara',
  fondTrame: 'Anyaman',
  fondCiel: 'Langit',
  fondAcier: 'Keluli',
  fondPeche: 'Pic',
  fondNuit: 'Malam',

  // shared/bubble.ts
  formeRond: 'Bulat',
  formeCarre: 'Segi empat sama',
  formePaysage: 'Landskap',
  formePortrait: 'Potret',
  filtreAucun: 'Tiada',
  filtreLumineux: 'Cerah',
  filtreChaud: 'Hangat',
  filtreFroid: 'Sejuk',
  filtreNoirEtBlanc: 'Hitam putih',

  // shared/titles.ts
  titreEnregistrement: 'Rakaman {date} pada {time}',

  // shared/brand.ts
  mentionCredit: 'Dicipta oleh Sargo Digital',
  mentionAppel: 'Muat turun milik anda secara percuma',

  // shared/chapters.ts
  repere: 'Penanda {n}',
  chapitreSansTitre: 'Tanpa tajuk',
  chapitreIntroduction: 'Pengenalan',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Perancis',
  langueEn: 'Inggeris',
  langueEs: 'Sepanyol',
  langueDe: 'Jerman',
  langueIt: 'Itali',
  languePt: 'Portugis',
  langueNl: 'Belanda',
  langueAr: 'Arab',
} satisfies Catalog['commun']
