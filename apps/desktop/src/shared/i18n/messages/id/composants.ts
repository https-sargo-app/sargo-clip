import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Pilih “{title}”',
  actions: 'Tindakan',
  actionsPour: 'Tindakan untuk “{title}”',
  partager: 'Bagikan…',
  renommer: 'Ganti nama',
  deplacerVers: 'Pindahkan ke…',
  dupliquer: 'Duplikat',
  afficherDansDossier: 'Tampilkan di folder',
  desarchiver: 'Batalkan arsip',
  archiver: 'Arsipkan',
  supprimer: 'Hapus',

  // toast.tsx
  annulerToast: 'Urungkan',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Batal',

  // captions.ts
  styleClassique: 'Klasik',
  styleContour: 'Garis tepi',
  styleMotAMot: 'Kata per kata',
  styleReseaux: 'Sosial',
  styleMinimal: 'Minimal',
  styleBandeau: 'Pita',
  positionHaut: 'Atas',
  positionMilieu: 'Tengah',
  positionBas: 'Bawah',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Belum ada subtitel',
  transcriptionLocale:
    'Transkripsi dilakukan di komputer Anda. Setelah itu, Anda dapat memperbaiki setiap baris dan mengekspornya ke .srt.',
  transcription: 'Transkripsi',
  enAttenteModele: 'Menunggu model…',
  enAttente: 'Menunggu…',
  transcriptionPourcentage: 'Mentranskripsi… {percent}%',
  genererSousTitres: 'Buat subtitel',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkripsi diaktifkan',
  activerTranscription: 'Aktifkan transkripsi',
  activerTranscriptionDescription:
    'Subtitel dibuat di komputer Anda. Video Anda tidak pernah dikirim ke internet.',
  continuerArrierePlan: 'Lanjutkan di latar belakang',
  annulerTelechargement: 'Batalkan unduhan',
  plusTard: 'Nanti',
  telechargerTaille: 'Unduh ({size})',
  modeleUneFois:
    'Model pengenalan suara Whisper (OpenAI, sumber terbuka) diunduh sekali saja, lalu semuanya berfungsi secara offline.',
  modeleLangue: 'Bahasa dideteksi otomatis; subtitel dapat diedit dan diekspor ke .srt.',
  modeleDuree: 'Video 5 menit ditranskripsi dalam beberapa menit, tergantung komputer Anda.',
  telechargementModele: 'Mengunduh model',
  telechargementAvancement: 'Mengunduh… {received} dari {total}',

  // useVideoActions.tsx
  videosArchivees: { other: '{count} video diarsipkan' },
  videosDesarchivees: { other: '{count} video dikeluarkan dari arsip' },
  videosSupprimees: { other: '{count} video dihapus' },
  videoRenommee: 'Nama video diubah',
  videoDupliquee: 'Video diduplikat',
  fermer: 'Tutup',
  enregistrer: 'Simpan',
  renommerVideo: 'Ganti nama video',
  titre: 'Judul',
  deplacerVersDossier: 'Pindahkan ke folder',
  nbVideosADeplacer: { other: '{count} video' },
  deplaceVers: 'Dipindahkan ke “{name}”',
  retireDuDossier: 'Dikeluarkan dari folder',
  deplacer: 'Pindahkan',
  dossier: 'Folder',
  aucunDossier: 'Tanpa folder',
  creerDossierDabord: 'Buat folder terlebih dahulu dengan “Folder baru”.',
  supprimerVideo: 'Hapus “{title}”?',
  supprimerVideos: { other: 'Hapus {count} video?' },
  supprimerDescription: 'Video tetap di Sampah selama 30 hari sebelum dihapus permanen.',
  nouveauDossier: 'Folder baru',
  nomDossier: 'Nama folder',
  creer: 'Buat',
  dossierCree: 'Folder dibuat',
} satisfies Catalog['composants']
