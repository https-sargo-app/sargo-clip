import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: '標題',
  trouveTag: '標籤',
  trouveChapitre: '章節',
  trouveTranscription: '逐字稿',

  // SearchDialog.tsx — dialog
  rechercher: '搜尋',
  placeholder: '搜尋影片、資料夾和逐字稿',
  effacer: '清除',
  fermer: '關閉',
  filtreTout: '全部',
  filtreVideos: '影片',
  filtreDossiers: '資料夾',
  resultats: '結果',
  videos: '影片',
  recentes: '最近',
  dossiers: '資料夾',
  dossierNbVideos: { other: '資料夾 · {count} 部影片' },
  aucunResultat: '找不到「{query}」的結果',
  aucunResultatAide: '搜尋範圍包含標題、資料夾、章節、#標籤，以及影片中說出的內容。',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: '瀏覽',
  ouvrir: '開啟',
  lireAuMoment: '從找到的位置播放',
  fermerRaccourci: '關閉',
} satisfies Catalog['recherche']
