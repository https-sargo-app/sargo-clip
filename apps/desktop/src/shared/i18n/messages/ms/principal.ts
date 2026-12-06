import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — sedang merakam',
  menuNouvelEnregistrement: 'Rakaman baharu',
  menuCapture: 'Tangkapan skrin',
  menuBibliotheque: 'Pustaka',
  menuQuitter: 'Keluar dari Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Tidak dapat menangkap skrin.',
  fenetreSansNom: 'Tetingkap',
  choisirZone: 'Pilih kawasan untuk dirakam.',
  aucunEcran: 'Tiada skrin untuk dirakam.',
  choisirFenetre: 'Pilih tetingkap untuk dirakam.',
  expediteurInconnu: 'Penghantar tidak diketahui.',
  operationInconnue: 'Operasi tidak diketahui.',
  erreurInterne: 'Ralat berlaku. Cuba lagi sebentar nanti.',
  formatInconnu: 'Format tidak diketahui.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Pilih imej latar belakang',
  filtreImages: 'Imej',
  telechargerCapture: 'Muat turun tangkapan skrin',
  nomCaptureDefaut: 'Tangkapan skrin',
  filtreImagePng: 'Imej PNG',
  importerVideo: 'Import video',
  filtreVideos: 'Video',
  exporterVideo: 'Eksport video',
  exporterGif: 'Eksport (imej animasi)',
  exporterAudio: 'Eksport (audio)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Imej animasi',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Pilih folder perkongsian',
  choisirDossierPartageMessage:
    'Pilih folder yang disegerakkan (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Sari kata',
  exporterSousTitres: 'Eksport sari kata',
  filtreSousTitres: 'Sari kata SubRip',

  // main/sources.ts
  ecranIntegre: 'Skrin terbina dalam',
  ecranNumero: 'Skrin {n}',
  sourcePleinEcran: 'Skrin penuh · {name}',
  sourceFenetre: 'Tetingkap · {name}',

  // main/library.ts
  videoIntrouvable: 'Video tidak ditemui.',
  dossierIntrouvable: 'Folder tidak ditemui.',
  titreVide: 'Tajuk tidak boleh kosong.',
  chapitresInvalides: 'Bab tidak sah.',
  tagsInvalides: 'Tag tidak sah.',
  placerDansCorbeille: 'Alihkan video ke Tong Sampah dahulu.',
  copieDe: 'Salinan {title}',
  nomDossierVide: 'Berikan nama kepada folder.',
  nomDossierTropLong: 'Nama terlalu panjang (maksimum {max} aksara).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Tangkapan skrin ini tidak lagi wujud.',
  identifiantInvalide: 'ID tidak sah.',
  texteInvalide: 'Teks tidak sah.',

  // main/updates.ts
  majServeurInjoignable: 'Tidak dapat menghubungi pelayan kemas kini. Semak sambungan anda.',
  majEchec: 'Semakan kemas kini gagal.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkripsi dibatalkan.',
  modeleOccupe: 'Tunggu sehingga transkripsi semasa selesai sebelum memadam model.',
  modeleAbsent: 'Muat turun model transkripsi dahulu.',
  transcriptionEchouee: 'Transkripsi gagal.',
  telechargementModeleImpossible:
    'Muat turun gagal. Semak sambungan Internet anda dan cuba lagi.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Muat turun gagal (ralat {status}).',
  modeleReponseVide: 'Muat turun gagal (respons kosong).',
  modeleFichierInattendu: 'Fail model tidak dijangka.',
  modeleInterrompu: 'Muat turun terganggu. Cuba lagi.',
  modeleAltere: 'Fail model {file} rosak. Cuba lagi.',

  // main/whisper/engine.ts
  moteurArrete: 'Enjin transkripsi telah berhenti.',
  transcriptionEchoueeDetail: 'Transkripsi gagal: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg tidak tersedia untuk platform ini.',
  ffmpegEchec: 'ffmpeg gagal (kod {code}): {detail}',
  miniatureImpossible: 'Tidak dapat mencipta lakaran kecil: {detail}',
  pasDeSon: 'Video ini tiada bunyi.',
  extractionSonImpossible: 'Tidak dapat mengekstrak bunyi: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Dimensi video tidak dapat dibaca.',
  pasDeSousTitres: 'Video ini belum mempunyai sari kata.',
  policeIntrouvable: 'Fon sari kata tidak ditemui.',
  sousTitresInvalides: 'Sari kata tidak sah.',

  // main/montage.ts
  montageInvalide: 'Suntingan tidak sah.',
  garderUnClip: 'Kekalkan sekurang-kurangnya satu klip.',
  tropDeClips: 'Terlalu banyak klip.',
  clipInvalide: 'Klip tidak sah.',
  choisirAutreVideo: 'Pilih video lain.',
  montageEnCours: 'Suntingan sedang dijalankan.',
  montageVide: 'Suntingan kosong.',
  clipIntrouvable: 'Satu klip dalam suntingan tidak ditemui.',
  montageEchec: 'Suntingan gagal: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Penukaran video gagal.',
  conversionEchoueeDetail: 'Penukaran video gagal. {detail}',
  enregistrementInacheve: 'Rakaman tidak selesai dengan betul.',
} satisfies Catalog['principal']
