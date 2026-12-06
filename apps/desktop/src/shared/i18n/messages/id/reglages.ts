import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Pengaturan',
  ongletGeneral: 'Umum',
  ongletEnregistrement: 'Perekaman',
  ongletSousTitres: 'Subtitel',
  ongletDonnees: 'Data',
  ongletAPropos: 'Tentang',
  enregistrer: 'Simpan',
  annuler: 'Batal',
  supprimer: 'Hapus',
  modificationsEnregistrees: 'Perubahan disimpan',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Bahasa',
  langueOrdinateur: 'Bahasa komputer',
  langueRedemarrage: 'Bahasa baru diterapkan saat Sargo Clip dimulai ulang.',
  redemarrerMaintenant: 'Mulai ulang sekarang',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Folder berbagi',
  partageLead:
    'Folder tersinkron (OneDrive, Google Drive, Dropbox, iCloud…) tempat “Kirim ke folder berbagi saya” menyalin video Anda.',
  aucunDossier: 'Belum ada folder yang dipilih.',
  changerDossier: 'Ganti folder…',
  choisirDossier: 'Pilih folder…',
  retirer: 'Hapus',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Pembaruan',
  majLead: 'Versi baru diterbitkan di halaman GitHub proyek.',
  majAuDemarrage: 'Periksa saat memulai',
  majAuDemarrageAide: 'Hanya nomor versi terbaru yang diminta; tidak ada data yang dikirim.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Perekaman',
  recLead: 'Pengaturan yang diterapkan pada setiap rekaman baru.',
  qualiteVideo: 'Kualitas video',
  qualiteAuto: 'Otomatis',
  qualiteAide: 'Otomatis: resolusi layar, hingga 1440p. 4K menghasilkan berkas yang lebih besar.',
  compteARebours: 'Hitung mundur',
  compteAReboursAide: 'Tiga detik sebelum mulai',
  inverserCamera: 'Balik kamera',
  inverserCameraAide: 'Efek cermin pada gelembung',
  sonOrdinateur: 'Audio komputer',
  sonOrdinateurAide: 'Direkam bersama mikrofon (video, musik, notifikasi)',
  surlignerClics: 'Sorot klik',
  surlignerClicsAideMac: 'Dalam mode Layar atau Area. macOS meminta izin “Pemantauan Input”.',
  surlignerClicsAide: 'Dalam mode Layar atau Area: lingkaran merah di setiap klik',
  zoomClics: 'Zoom pada klik',
  zoomClicsAide: 'Dalam mode Layar atau Area: zoom disarankan saat mengedit',
  masquerIcones: 'Sembunyikan ikon desktop',
  masquerIconesAide: 'Selama perekaman; ikon muncul kembali saat dihentikan',
  raccourcisTitre: 'Pintasan keyboard',
  raccourciDemarrer: 'Mulai / hentikan',
  raccourciRepere: 'Tambah penanda (saat merekam)',
  raccourciCapture: 'Tangkapan layar',
  raccourciRechercher: 'Cari',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Subtitel',
  sousTitresLead: 'Transkripsi di komputer ini, tanpa mengirim audio.',
  genererAuto: 'Buat otomatis',
  genererAutoAide: 'Begitu perekaman selesai, setelah model terinstal',
  langueParlee: 'Bahasa lisan',
  detecter: 'Deteksi',
  langueFr: 'Prancis',
  langueEn: 'Inggris',
  langueEs: 'Spanyol',
  langueDe: 'Jerman',
  langueIt: 'Italia',
  languePt: 'Portugis',
  langueNl: 'Belanda',
  langueAr: 'Arab',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Model transkripsi dihapus',
  modeleTitre: 'Model transkripsi',
  modeleLead: 'Whisper, diunduh sekali lalu digunakan secara offline.',
  modeleTelechargement: 'Mengunduh: {received} dari {total}',
  modeleProgression: 'Unduhan model',
  annulerTelechargement: 'Batalkan unduhan',
  modeleInstalle: 'Terinstal · {size}',
  supprimerModele: 'Hapus model…',
  modeleNonInstalle: 'Belum terinstal · {size} untuk diunduh',
  telechargerModele: 'Unduh model',
  supprimerModeleTitre: 'Hapus model transkripsi?',
  supprimerModeleTexte:
    'Subtitel yang sudah dibuat tetap disimpan. Anda perlu mengunduh ulang model ({size}) untuk mentranskripsi video baru.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Penyimpanan',
  stockageLead: 'Video Anda tetap di komputer ini.',
  stockageUtilise: { other: '{size} terpakai · {count} video' },
  ouvrirDossier: 'Buka folder',
  conservationTitre: 'Retensi',
  conservationLead:
    'Video yang diarsipkan dipindahkan ke Sampah setelah jangka waktu ini, lalu dihapus 30 hari kemudian.',
  conservationLabel: 'Retensi video yang diarsipkan',
  conservation6Mois: '6 bulan',
  conservation1An: '1 tahun',
  conservation2Ans: '2 tahun',
  conservationJamais: 'Tidak pernah',

  // screens/reglages/Reglages.tsx — About
  version: 'Versi {version}',
  licenceTexte:
    'Aplikasi gratis dan sumber terbuka, diterbitkan oleh Sargo Digital dengan lisensi Apache 2.0.',
  redemarrerInstaller: 'Mulai ulang dan instal',
  ouvrirPageProjet: 'Buka halaman proyek',
  rechercherMaj: 'Periksa pembaruan',
  licencesTitre: 'Lisensi dan kode sumber',
  licencesLead:
    'Sargo Clip dibangun di atas perangkat lunak sumber terbuka, termasuk Electron, FFmpeg (lisensi GPL), dan ONNX Runtime. Kode sumber aplikasi dan FFmpeg tersedia.',
  voirLicences: 'Lihat lisensi',
  codeSource: 'Kode sumber',
  confidentialiteTitre: 'Privasi',
  confidentialiteLead:
    'Tanpa akun, tanpa statistik penggunaan. Video, transkrip, dan pengaturan Anda tetap di komputer ini. Internet hanya digunakan untuk mengunduh model transkripsi (jika Anda setuju) dan memeriksa pembaruan (dapat dinonaktifkan).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Belum ada pemeriksaan pembaruan sejak aplikasi dimulai.',
  majEtatRecherche: 'Mencari versi baru…',
  majEtatAJour: 'Anda menggunakan versi terbaru.',
  majEtatDisponible: 'Versi {version} tersedia, mengunduh…',
  majEtatTelechargement: 'Mengunduh versi {version}: {percent}%',
  majEtatPrete: 'Versi {version} sudah siap. Mulai ulang untuk menginstalnya.',
  majEtatNonPrisEnCharge:
    'Pembaruan otomatis tersedia di aplikasi yang terinstal. Versi baru dapat diunduh dari halaman proyek.',
} satisfies Catalog['reglages']
