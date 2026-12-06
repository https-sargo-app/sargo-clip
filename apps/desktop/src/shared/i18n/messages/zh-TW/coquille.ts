import type { Catalog } from '../../types'

export default {
  navigationPrincipale: '主要導覽',
  accueil: '首頁',
  maBibliotheque: '我的資料庫',
  aRegarderPlusTard: '稍後觀看',
  historique: '觀看記錄',
  reglages: '設定',
  miseAJourPrete: '更新已就緒',
  version: '版本 {version}',
  redemarrer: '重新啟動',
  enregistrerVideo: '錄製影片',
  rechercher: '搜尋影片、資料夾和逐字稿',
  aLInstant: '剛剛',
  erreurAutorisations: 'Sargo Clip 無法取用螢幕、攝影機或麥克風。請檢查權限設定。',
  erreurIntrouvable: '找不到所選的攝影機或麥克風。請選擇其他裝置。',
  erreurOccupe: '攝影機或麥克風正由其他 App 使用中。',
  erreurDemarrage: '無法開始錄製。',
  erreurInconnue: '發生錯誤。請稍後再試一次。',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
