import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: '{count} tangkapan skrin' },
  nbAnnotations: { other: '{count} anotasi' },
  captureSupprimee: 'Tangkapan skrin dialihkan ke Tong Sampah',
  aucuneCapture: 'Tiada tangkapan skrin',
  aucuneCaptureTexte:
    'Tangkap kawasan skrin, anotasikannya dan kongsi imej dengan satu klik.',
  prendreCapture: 'Ambil tangkapan skrin',
  ouRaccourci: 'atau {keys}',
  supprimerCapture: 'Padam “{title}”',
  supprimerCaptureTitre: 'Padam tangkapan skrin ini?',
  supprimerCaptureTexte: 'Imej berserta anotasinya dialihkan ke tong sampah komputer.',
  annuler: 'Batal',
  supprimer: 'Padam',

  // screens/capture/Zone.tsx
  choisirZone: 'Pilih kawasan untuk ditangkap',
  glisserZone: 'Seret untuk memilih kawasan',
  toutEcran: 'Skrin penuh',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Kembali ke tangkapan skrin',
  imageCopiee: 'Imej disalin ke papan keratan',
  imageTelechargee: 'Imej dimuat turun',
  telechargementEchoue: 'Muat turun gagal.',
  echapRevenir: 'Tekan Esc untuk kembali ke editor',
  quitter: 'Keluar',
  retourBibliotheque: 'Kembali ke pustaka',
  enregistrementEnCours: 'Menyimpan…',
  enregistree: 'Disimpan',
  afficherDossier: 'Tunjukkan dalam folder',
  telechargerPng: 'Muat turun .png',
  copierImage: 'Salin imej',
  outilsAnnotation: 'Alat anotasi',
  couleur: 'Warna {name}',
  annotations: 'Anotasi',
  aucuneAnnotation:
    'Pilih alat di sebelah kiri, kemudian lukis pada imej. Kabur menyembunyikan maklumat sensitif.',
  supprimerAnnotation: 'Padam anotasi “{title}”',
  transformerVideo: 'Jadikan video',
  transformerVideoTexte:
    'Terangkan tangkapan skrin ini dengan suara: Sargo Clip memaparkan imej dalam skrin penuh dan membuka perakam.',
  commenterVideo: 'Ulas dalam video',
  nouvelleCapture: 'Tangkapan skrin baharu',
  texteAnnotation: 'Teks anotasi',
  votreTexte: 'Teks anda',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Tidak dapat membaca imej',
  canevasIndisponible: 'Kanvas tidak tersedia',
  exportImpossible: 'Tidak dapat mengeksport imej',
  bandeauInvitation: 'Muat turun milik anda secara percuma: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Rakaman tidak dapat dimulakan.',
  enregistrementInterrompu: 'Rakaman terganggu.',
} satisfies Catalog['capture']
