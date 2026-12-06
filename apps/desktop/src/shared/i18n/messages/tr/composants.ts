import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Seç: “{title}”',
  actions: 'İşlemler',
  actionsPour: 'İşlemler: “{title}”',
  partager: 'Paylaş…',
  renommer: 'Yeniden adlandır',
  deplacerVers: 'Taşı…',
  dupliquer: 'Çoğalt',
  afficherDansDossier: 'Klasörde göster',
  desarchiver: 'Arşivden çıkar',
  archiver: 'Arşivle',
  supprimer: 'Sil',

  // toast.tsx
  annulerToast: 'Geri al',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'İptal',

  // captions.ts
  styleClassique: 'Klasik',
  styleContour: 'Kontur',
  styleMotAMot: 'Kelime kelime',
  styleReseaux: 'Sosyal',
  styleMinimal: 'Minimal',
  styleBandeau: 'Şerit',
  positionHaut: 'Üst',
  positionMilieu: 'Orta',
  positionBas: 'Alt',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Henüz altyazı yok',
  transcriptionLocale:
    'Transkripsiyon bilgisayarınızda yapılır. Ardından her satırı düzeltebilir ve .srt olarak dışa aktarabilirsiniz.',
  transcription: 'Transkripsiyon',
  enAttenteModele: 'Model bekleniyor…',
  enAttente: 'Bekleniyor…',
  transcriptionPourcentage: 'Transkripsiyon… %{percent}',
  genererSousTitres: 'Altyazı oluştur',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkripsiyon etkinleştirildi',
  activerTranscription: 'Transkripsiyonu etkinleştir',
  activerTranscriptionDescription:
    'Altyazılar bilgisayarınızda oluşturulur. Videolarınız asla internete gönderilmez.',
  continuerArrierePlan: 'Arka planda devam et',
  annulerTelechargement: 'İndirmeyi iptal et',
  plusTard: 'Daha sonra',
  telechargerTaille: 'İndir ({size})',
  modeleUneFois:
    'Whisper konuşma tanıma modeli (OpenAI, açık kaynak) yalnızca bir kez indirilir; ardından her şey çevrimdışı çalışır.',
  modeleLangue:
    'Dil otomatik algılanır; altyazılar düzenlenebilir ve .srt olarak dışa aktarılabilir.',
  modeleDuree: '5 dakikalık bir video, bilgisayarınıza bağlı olarak birkaç dakikada metne dökülür.',
  telechargementModele: 'Model indiriliyor',
  telechargementAvancement: 'İndiriliyor… {received} / {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video arşivlendi', other: '{count} video arşivlendi' },
  videosDesarchivees: {
    one: 'Video arşivden çıkarıldı',
    other: '{count} video arşivden çıkarıldı',
  },
  videosSupprimees: { one: 'Video silindi', other: '{count} video silindi' },
  videoRenommee: 'Video yeniden adlandırıldı',
  videoDupliquee: 'Video çoğaltıldı',
  fermer: 'Kapat',
  enregistrer: 'Kaydet',
  renommerVideo: 'Videoyu yeniden adlandır',
  titre: 'Başlık',
  deplacerVersDossier: 'Klasöre taşı',
  nbVideosADeplacer: { one: '{count} video', other: '{count} video' },
  deplaceVers: 'Şu klasöre taşındı: “{name}”',
  retireDuDossier: 'Klasörden çıkarıldı',
  deplacer: 'Taşı',
  dossier: 'Klasör',
  aucunDossier: 'Klasör yok',
  creerDossierDabord: 'Önce “Yeni klasör” ile bir klasör oluşturun.',
  supprimerVideo: '“{title}” silinsin mi?',
  supprimerVideos: { one: '{count} video silinsin mi?', other: '{count} video silinsin mi?' },
  supprimerDescription: 'Video, kalıcı olarak silinmeden önce 30 gün boyunca çöp sepetinde kalır.',
  nouveauDossier: 'Yeni klasör',
  nomDossier: 'Klasör adı',
  creer: 'Oluştur',
  dossierCree: 'Klasör oluşturuldu',
} satisfies Catalog['composants']
