import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Batal',
  termine: 'Selesai',
  fermer: 'Tutup',
  camera: 'Kamera',
  apercuCamera: 'Pratinjau kamera',
  niveauMicro: 'Level mikrofon',
  notesOrateur: 'Catatan pembicara',
  couleurLibre: 'Warna kustom',
  aucuneCamera: 'Kamera tidak ditemukan',
  pourcentage: '{value}%',
  secondes: '{seconds} dtk',

  // Blur.tsx
  flouTitre: 'Area yang diburamkan',
  flouChoisirZones: 'Pilih area yang akan diburamkan',
  zoneFloutee: 'Area buram',
  retirerZoneFloutee: 'Hapus area buram {number}',
  flouMaximum: { other: 'Maksimal {count} area' },
  flouConsigne: 'Seret untuk memilih area yang akan diburamkan',
  toutEffacer: 'Hapus semua',

  // Bubble.tsx
  bulleTitre: 'Gelembung kamera',
  afficherCamera: 'Tampilkan kamera',
  tailleEtFormeBulle: 'Ukuran dan bentuk gelembung',
  tailleBulle: 'Ukuran gelembung',
  reglagesCamera: 'Pengaturan kamera',
  fermerPanneauCamera: 'Tutup pengaturan kamera',
  forme: 'Bentuk',
  filtre: 'Filter',
  arrierePlan: 'Latar belakang',
  aucunArrierePlan: 'Tanpa latar belakang',
  flouLeger: 'Buram ringan',
  flouFort: 'Buram kuat',
  fondGrisClair: 'Latar abu-abu muda',
  fondGris: 'Latar abu-abu',
  fondNoir: 'Latar hitam',
  imageArrierePlan: 'Gambar latar belakang…',
  preparationDetourage: 'Menyiapkan penghapusan latar…',
  arrierePlansIndisponibles:
    'Latar belakang tidak tersedia di komputer ini (memerlukan akselerasi grafis).',
  effetMiroir: 'Efek cermin',

  // CameraStage.tsx
  cameraSeule: 'Kamera saja',
  imageCamera: 'Gambar kamera',
  quitterPleinEcran: 'Keluar dari layar penuh',
  pleinEcran: 'Layar penuh',

  // Controls.tsx
  controlesEnregistrement: 'Kontrol perekaman',
  arreterEtTerminer: 'Hentikan dan selesaikan',
  reprendre: 'Lanjutkan',
  pause: 'Jeda',
  revenirEtRogner: 'Mundur dan pangkas',
  dureeEnregistree: 'Durasi terekam',
  microMuetDetail: 'Tidak ada suara: pastikan mikrofon tidak dibisukan atau dicabut.',
  microMuet: 'Mikrofon bisu?',
  ajouterRepere: 'Tambah penanda',
  ajouterRepereRaccourci: 'Tambah penanda ({keys})',
  repereAjoute: 'Penanda {number} ditambahkan',
  dessinerEcran: 'Gambar di layar',
  recommencer: 'Mulai lagi',
  annulerEtSupprimer: 'Batal dan hapus',

  // Draw.tsx
  dessinEcran: 'Menggambar di layar',
  outilsDessin: 'Alat gambar',

  // Notes.tsx
  notes: 'Catatan',
  terminer: 'Selesai',
  modifier: 'Edit',
  fermerNotes: 'Tutup catatan',
  texteNotes: 'Teks catatan',
  notesExemple: '# Pendahuluan\nTulis catatan Anda di sini. Baris yang diawali # menjadi judul.',
  aucuneNote: 'Tidak ada catatan. Pilih “Edit” untuk menulisnya.',
  pauseDefilement: 'Jeda gulir',
  lancerDefilement: 'Mulai gulir',
  vitesse: 'Kecepatan',
  vitesseDefilement: 'Kecepatan gulir',

  // Ready.tsx
  videoPrete: 'Video Anda sudah siap',
  enregistreeLocalement: 'Disimpan di komputer ini dalam format MP4.',
  afficherDansDossier: 'Tampilkan di folder',
  ouvrirVideo: 'Buka video',
  partager: 'Bagikan',
  refaireEnregistrement: 'Rekam ulang',
  finalisation: 'Menyelesaikan video…',
  conversionLocale: 'Mengonversi ke MP4 di komputer ini.',
  conversionVideo: 'Konversi video',

  // RecordZone.tsx
  choisirZone: 'Pilih area yang akan direkam',
  zoneConsigne: 'Seret untuk memilih area yang akan direkam',

  // Studio.tsx
  fondStudio: 'Latar studio',
  choisirFenetre: 'Pilih jendela yang akan direkam',
  choisirFenetreNommee: 'Pilih “{name}”',
  enregistrerFenetreNommee: 'Rekam jendela “{name}”',
  fenetresOuvertes: 'Jendela terbuka',
  rechercheFenetres: 'Mencari jendela…',
  fenetreConsigne: 'Arahkan kursor ke jendela, lalu klik untuk merekamnya',
  fenetreChoisie: 'Jendela terpilih',

  // Trim.tsx
  secondesRognees: '{seconds} dtk dipangkas',
  retablir: 'Pulihkan',
  reprendreEnregistrement: 'Lanjutkan perekaman',
  rognerFin: 'Pangkas akhir rekaman',
  dureeARogner: 'Durasi yang dipangkas',
  quitter: 'Tutup',
  rognerResume: 'akan dipangkas · dapat dipulihkan sampai perekaman selesai',
  rogner: 'Pangkas',
} satisfies Catalog['enregistreur']
