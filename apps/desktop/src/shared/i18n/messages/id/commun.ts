import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'Tidak ada',
  flouZones: { other: '{count} area' },

  // shared/share.ts
  nomVideoDefaut: 'Video',
  fichierExtrait: 'cuplikan',
  fichierCarre: 'persegi',
  fichierSousTitres: 'subtitel',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'Pilih',
  outilFleche: 'Panah',
  outilCadre: 'Kotak',
  outilTexte: 'Teks',
  outilNumero: 'Nomor',
  outilFlou: 'Buram',
  outilSurligner: 'Sorot',
  couleurCaptureRouge: 'merah',
  couleurCaptureBleu: 'biru',
  couleurCaptureJaune: 'kuning',
  couleurCaptureNoir: 'hitam',
  annotationFleche: 'Panah',
  annotationCadre: 'Kotak',
  annotationRectangle: 'Persegi panjang',
  annotationSurlignage: 'Sorotan',
  annotationSurligneur: 'Stabilo',
  annotationZoneMasquee: 'Area tersembunyi',
  annotationFlouDetail: 'Buram · tidak terbaca pada gambar yang diekspor',
  annotationTexteVide: 'Teks kosong',
  annotationTexte: 'Teks',
  annotationNumeroTitre: 'Nomor {n}',
  annotationNumero: 'Nomor',
  titreCapture: 'Tangkapan layar {date} pukul {time}',

  // shared/drawing.ts
  dessinStylo: 'Pena',
  dessinFleche: 'Panah',
  dessinGomme: 'Penghapus',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'Merah',
  couleurNoir: 'Hitam',
  couleurBlanc: 'Putih',
  couleurGris: 'Abu-abu',
  couleurGrisClair: 'Abu-abu muda',

  // shared/backdrop.ts
  fondCraie: 'Kapur',
  fondPapier: 'Kertas',
  fondArdoise: 'Batu tulis',
  fondBraise: 'Bara',
  fondTrame: 'Anyaman',
  fondCiel: 'Langit',
  fondAcier: 'Baja',
  fondPeche: 'Persik',
  fondNuit: 'Malam',

  // shared/bubble.ts
  formeRond: 'Bulat',
  formeCarre: 'Persegi',
  formePaysage: 'Lanskap',
  formePortrait: 'Potret',
  filtreAucun: 'Tidak ada',
  filtreLumineux: 'Cerah',
  filtreChaud: 'Hangat',
  filtreFroid: 'Sejuk',
  filtreNoirEtBlanc: 'Hitam putih',

  // shared/titles.ts
  titreEnregistrement: 'Rekaman {date} pukul {time}',

  // shared/brand.ts
  mentionCredit: 'Dibuat oleh Sargo Digital',
  mentionAppel: 'Unduh milik Anda gratis',

  // shared/chapters.ts
  repere: 'Penanda {n}',
  chapitreSansTitre: 'Tanpa judul',
  chapitreIntroduction: 'Pendahuluan',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'Prancis',
  langueEn: 'Inggris',
  langueEs: 'Spanyol',
  langueDe: 'Jerman',
  langueIt: 'Italia',
  languePt: 'Portugis',
  langueNl: 'Belanda',
  langueAr: 'Arab',
} satisfies Catalog['commun']
