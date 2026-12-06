import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: '标题',
  trouveTag: '标签',
  trouveChapitre: '章节',
  trouveTranscription: '转录文本',

  // SearchDialog.tsx — dialog
  rechercher: '搜索',
  placeholder: '搜索视频、文件夹和转录文本',
  effacer: '清除',
  fermer: '关闭',
  filtreTout: '全部',
  filtreVideos: '视频',
  filtreDossiers: '文件夹',
  resultats: '结果',
  videos: '视频',
  recentes: '最近',
  dossiers: '文件夹',
  dossierNbVideos: { other: '文件夹 · {count} 个视频' },
  aucunResultat: '没有与“{query}”相关的结果',
  aucunResultatAide: '搜索范围包括标题、文件夹、章节、#标签以及视频中说的话。',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: '浏览',
  ouvrir: '打开',
  lireAuMoment: '从找到的位置播放',
  fermerRaccourci: '关闭',
} satisfies Catalog['recherche']
