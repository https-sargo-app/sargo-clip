import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — sedang merekam',
  menuNouvelEnregistrement: 'Rekaman baru',
  menuCapture: 'Tangkapan layar',
  menuBibliotheque: 'Pustaka',
  menuQuitter: 'Keluar dari Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Tidak dapat menangkap layar.',
  fenetreSansNom: 'Jendela',
  choisirZone: 'Pilih area yang akan direkam.',
  aucunEcran: 'Tidak ada layar untuk direkam.',
  choisirFenetre: 'Pilih jendela yang akan direkam.',
  expediteurInconnu: 'Pengirim tidak dikenal.',
  operationInconnue: 'Operasi tidak dikenal.',
  erreurInterne: 'Terjadi kesalahan. Coba lagi sebentar lagi.',
  formatInconnu: 'Format tidak dikenal.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Pilih gambar latar',
  filtreImages: 'Gambar',
  telechargerCapture: 'Unduh tangkapan layar',
  nomCaptureDefaut: 'Tangkapan layar',
  filtreImagePng: 'Gambar PNG',
  importerVideo: 'Impor video',
  filtreVideos: 'Video',
  exporterVideo: 'Ekspor video',
  exporterGif: 'Ekspor (gambar animasi)',
  exporterAudio: 'Ekspor (audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Gambar animasi',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Pilih folder berbagi',
  choisirDossierPartageMessage:
    'Pilih folder tersinkron (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Subtitel',
  exporterSousTitres: 'Ekspor subtitel',
  filtreSousTitres: 'Subtitel SubRip',

  // main/sources.ts
  ecranIntegre: 'Layar bawaan',
  ecranNumero: 'Layar {n}',
  sourcePleinEcran: 'Layar penuh · {name}',
  sourceFenetre: 'Jendela · {name}',

  // main/library.ts
  videoIntrouvable: 'Video tidak ditemukan.',
  dossierIntrouvable: 'Folder tidak ditemukan.',
  titreVide: 'Judul tidak boleh kosong.',
  chapitresInvalides: 'Bab tidak valid.',
  tagsInvalides: 'Tag tidak valid.',
  placerDansCorbeille: 'Pindahkan video ke Sampah terlebih dahulu.',
  copieDe: 'Salinan {title}',
  nomDossierVide: 'Beri nama folder.',
  nomDossierTropLong: 'Nama terlalu panjang (maksimal {max} karakter).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Tangkapan layar ini sudah tidak ada.',
  identifiantInvalide: 'ID tidak valid.',
  texteInvalide: 'Teks tidak valid.',

  // main/updates.ts
  majServeurInjoignable: 'Tidak dapat menjangkau server pembaruan. Periksa koneksi Anda.',
  majEchec: 'Gagal memeriksa pembaruan.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkripsi dibatalkan.',
  modeleOccupe: 'Tunggu hingga transkripsi yang sedang berjalan selesai sebelum menghapus model.',
  modeleAbsent: 'Unduh model transkripsi terlebih dahulu.',
  transcriptionEchouee: 'Transkripsi gagal.',
  telechargementModeleImpossible: 'Unduhan gagal. Periksa koneksi internet Anda, lalu coba lagi.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Unduhan gagal (kesalahan {status}).',
  modeleReponseVide: 'Unduhan gagal (respons kosong).',
  modeleFichierInattendu: 'Berkas model tidak terduga.',
  modeleInterrompu: 'Unduhan terputus. Coba lagi.',
  modeleAltere: 'Berkas model {file} rusak. Coba lagi.',

  // main/whisper/engine.ts
  moteurArrete: 'Mesin transkripsi berhenti.',
  transcriptionEchoueeDetail: 'Transkripsi gagal: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg tidak tersedia untuk platform ini.',
  ffmpegEchec: 'ffmpeg gagal (kode {code}): {detail}',
  miniatureImpossible: 'Tidak dapat membuat gambar mini: {detail}',
  pasDeSon: 'Video ini tidak memiliki suara.',
  extractionSonImpossible: 'Tidak dapat mengekstrak suara: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Dimensi video tidak dapat dibaca.',
  pasDeSousTitres: 'Video ini belum memiliki subtitel.',
  policeIntrouvable: 'Font subtitel tidak ditemukan.',
  sousTitresInvalides: 'Subtitel tidak valid.',

  // main/montage.ts
  montageInvalide: 'Suntingan tidak valid.',
  garderUnClip: 'Sisakan setidaknya satu klip.',
  tropDeClips: 'Terlalu banyak klip.',
  clipInvalide: 'Klip tidak valid.',
  choisirAutreVideo: 'Pilih video lain.',
  montageEnCours: 'Penyuntingan sedang berjalan.',
  montageVide: 'Suntingan kosong.',
  clipIntrouvable: 'Salah satu klip suntingan tidak ditemukan.',
  montageEchec: 'Penyuntingan gagal: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Konversi video gagal.',
  conversionEchoueeDetail: 'Konversi video gagal. {detail}',
  enregistrementInacheve: 'Perekaman tidak selesai dengan benar.',
} satisfies Catalog['principal']
