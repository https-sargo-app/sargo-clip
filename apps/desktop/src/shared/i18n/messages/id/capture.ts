import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: '{count} tangkapan layar' },
  nbAnnotations: { other: '{count} anotasi' },
  captureSupprimee: 'Tangkapan layar dipindahkan ke Sampah',
  aucuneCapture: 'Tidak ada tangkapan layar',
  aucuneCaptureTexte:
    'Tangkap area layar, beri anotasi, lalu bagikan gambarnya dengan sekali klik.',
  prendreCapture: 'Ambil tangkapan layar',
  ouRaccourci: 'atau {keys}',
  supprimerCapture: 'Hapus “{title}”',
  supprimerCaptureTitre: 'Hapus tangkapan layar ini?',
  supprimerCaptureTexte: 'Gambar beserta anotasinya dipindahkan ke tempat sampah komputer.',
  annuler: 'Batal',
  supprimer: 'Hapus',

  // screens/capture/Zone.tsx
  choisirZone: 'Pilih area yang akan ditangkap',
  glisserZone: 'Seret untuk memilih area',
  toutEcran: 'Layar penuh',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Kembali ke tangkapan layar',
  imageCopiee: 'Gambar disalin ke papan klip',
  imageTelechargee: 'Gambar diunduh',
  telechargementEchoue: 'Unduhan gagal.',
  echapRevenir: 'Tekan Esc untuk kembali ke editor',
  quitter: 'Keluar',
  retourBibliotheque: 'Kembali ke pustaka',
  enregistrementEnCours: 'Menyimpan…',
  enregistree: 'Tersimpan',
  afficherDossier: 'Tampilkan di folder',
  telechargerPng: 'Unduh .png',
  copierImage: 'Salin gambar',
  outilsAnnotation: 'Alat anotasi',
  couleur: 'Warna {name}',
  annotations: 'Anotasi',
  aucuneAnnotation:
    'Pilih alat di sebelah kiri, lalu gambar di atas tangkapan. Buram menyembunyikan informasi sensitif.',
  supprimerAnnotation: 'Hapus anotasi “{title}”',
  transformerVideo: 'Jadikan video',
  transformerVideoTexte:
    'Jelaskan tangkapan layar ini dengan suara: Sargo Clip menampilkan gambar dalam layar penuh dan membuka perekam.',
  commenterVideo: 'Komentari lewat video',
  nouvelleCapture: 'Tangkapan layar baru',
  texteAnnotation: 'Teks anotasi',
  votreTexte: 'Teks Anda',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Tidak dapat membaca gambar',
  canevasIndisponible: 'Kanvas tidak tersedia',
  exportImpossible: 'Tidak dapat mengekspor gambar',
  bandeauInvitation: 'Unduh milik Anda gratis: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Perekaman tidak dapat dimulai.',
  enregistrementInterrompu: 'Perekaman terhenti.',
} satisfies Catalog['capture']
