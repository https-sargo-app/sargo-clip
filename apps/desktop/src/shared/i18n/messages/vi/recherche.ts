import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'tiêu đề',
  trouveTag: 'thẻ',
  trouveChapitre: 'chương',
  trouveTranscription: 'bản chép lời',

  // SearchDialog.tsx — dialog
  rechercher: 'Tìm kiếm',
  placeholder: 'Tìm video, thư mục và bản chép lời',
  effacer: 'Xóa',
  fermer: 'Đóng',
  filtreTout: 'Tất cả',
  filtreVideos: 'Video',
  filtreDossiers: 'Thư mục',
  resultats: 'Kết quả',
  videos: 'Video',
  recentes: 'Gần đây',
  dossiers: 'Thư mục',
  dossierNbVideos: { other: 'Thư mục · {count} video' },
  aucunResultat: 'Không có kết quả cho “{query}”',
  aucunResultatAide: 'Tìm kiếm trong tiêu đề, thư mục, chương, #thẻ và lời nói trong video.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'di chuyển',
  ouvrir: 'mở',
  lireAuMoment: 'phát tại vị trí tìm thấy',
  fermerRaccourci: 'đóng',
} satisfies Catalog['recherche']
