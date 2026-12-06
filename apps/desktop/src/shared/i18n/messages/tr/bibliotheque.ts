import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Kitaplığım',
  nouveauDossier: 'Yeni klasör',
  nouvelleVideo: 'Yeni video',
  contenus: 'İçerik',
  videos: 'Videolar',
  archives: 'Arşiv',
  capturesEcran: 'Ekran görüntüleri',
  corbeille: 'Çöp sepeti',
  nbVideos: { one: '{count} video', other: '{count} video' },
  videosImportees: { one: 'Video içe aktarıldı', other: '{count} video içe aktarıldı' },
  formatNonPrisEnCharge: 'Desteklenmeyen biçim: {fichiers}',
  dossiers: 'Klasörler',
  filtrerParTag: 'Etikete göre filtrele',
  toutesMesVideos: 'Tüm videolarım',
  videArchivesTitre: 'Arşivlenmiş video yok',
  videArchivesTexte:
    'Arşivlenen videolara bağlantıları üzerinden erişilebilir; kitaplığınızı kalabalıklaştırmazlar.',
  videFiltreTitre: 'Video bulunamadı',
  videFiltreTexte: 'Başka bir filtre veya arama deneyin.',
  videTitre: 'Henüz video yok',
  videTexte:
    'Kayıtlarınız biter bitmez burada görünür. Bu sayfaya bir video dosyası da sürükleyebilirsiniz.',
  actionsGroupees: 'Toplu işlemler',
  selectionnees: { one: '{count} seçili', other: '{count} seçili' },
  deplacer: 'Taşı',
  archiver: 'Arşivle',
  supprimer: 'Sil',
  annulerSelection: 'Seçimi kaldır',
} satisfies Catalog['bibliotheque']
