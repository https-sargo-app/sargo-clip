import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Pilih “{title}”',
  actions: 'Tindakan',
  actionsPour: 'Tindakan untuk “{title}”',
  partager: 'Kongsi…',
  renommer: 'Namakan semula',
  deplacerVers: 'Alih ke…',
  dupliquer: 'Pendua',
  afficherDansDossier: 'Tunjukkan dalam folder',
  desarchiver: 'Nyaharkib',
  archiver: 'Arkibkan',
  supprimer: 'Padam',

  // toast.tsx
  annulerToast: 'Buat asal',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Batal',

  // captions.ts
  styleClassique: 'Klasik',
  styleContour: 'Garis luar',
  styleMotAMot: 'Kata demi kata',
  styleReseaux: 'Sosial',
  styleMinimal: 'Minimal',
  styleBandeau: 'Jalur',
  positionHaut: 'Atas',
  positionMilieu: 'Tengah',
  positionBas: 'Bawah',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Belum ada sari kata',
  transcriptionLocale:
    'Transkripsi dilakukan pada komputer anda. Kemudian anda boleh membetulkan setiap baris dan mengeksportnya sebagai .srt.',
  transcription: 'Transkripsi',
  enAttenteModele: 'Menunggu model…',
  enAttente: 'Menunggu…',
  transcriptionPourcentage: 'Mentranskripsi… {percent}%',
  genererSousTitres: 'Jana sari kata',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkripsi dihidupkan',
  activerTranscription: 'Hidupkan transkripsi',
  activerTranscriptionDescription:
    'Sari kata dicipta pada komputer anda. Video anda tidak pernah dihantar dalam talian.',
  continuerArrierePlan: 'Teruskan di latar belakang',
  annulerTelechargement: 'Batalkan muat turun',
  plusTard: 'Kemudian',
  telechargerTaille: 'Muat turun ({size})',
  modeleUneFois:
    'Model pengecaman pertuturan Whisper (OpenAI, sumber terbuka) dimuat turun sekali sahaja, kemudian semuanya berfungsi di luar talian.',
  modeleLangue:
    'Bahasa dikesan secara automatik; sari kata boleh diedit dan dieksport sebagai .srt.',
  modeleDuree: 'Video 5 minit ditranskripsi dalam beberapa minit, bergantung pada komputer anda.',
  telechargementModele: 'Memuat turun model',
  telechargementAvancement: 'Memuat turun… {received} daripada {total}',

  // useVideoActions.tsx
  videosArchivees: { other: '{count} video diarkibkan' },
  videosDesarchivees: { other: '{count} video dinyaharkibkan' },
  videosSupprimees: { other: '{count} video dipadam' },
  videoRenommee: 'Video dinamakan semula',
  videoDupliquee: 'Pendua video dibuat',
  fermer: 'Tutup',
  enregistrer: 'Simpan',
  renommerVideo: 'Namakan semula video',
  titre: 'Tajuk',
  deplacerVersDossier: 'Alih ke folder',
  nbVideosADeplacer: { other: '{count} video' },
  deplaceVers: 'Dialihkan ke “{name}”',
  retireDuDossier: 'Dikeluarkan daripada folder',
  deplacer: 'Alih',
  dossier: 'Folder',
  aucunDossier: 'Tiada folder',
  creerDossierDabord: 'Cipta folder dahulu dengan “Folder baharu”.',
  supprimerVideo: 'Padam “{title}”?',
  supprimerVideos: { other: 'Padam {count} video?' },
  supprimerDescription:
    'Video kekal dalam Tong Sampah selama 30 hari sebelum dipadam secara kekal.',
  nouveauDossier: 'Folder baharu',
  nomDossier: 'Nama folder',
  creer: 'Cipta',
  dossierCree: 'Folder dicipta',
} satisfies Catalog['composants']
