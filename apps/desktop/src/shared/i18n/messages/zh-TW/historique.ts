import type { Catalog } from '../../types'

export default {
  aujourdhui: '今天',
  hier: '昨天',
  ajouteesRecemment: '最近加入',
  enregistree: '{quand}錄製',
  ajoutee: '{quand}加入',
  vueEnEntier: '已看完',
  arreteeA: '停在 {position} / {duree}',
  pasEncoreVue: '尚未觀看',
  reprendre: '繼續觀看',
  revoir: '重看',
  lire: '播放',
  retirer: '移除「{title}」',
  maBibliotheque: '我的資料庫',
  historique: '觀看記錄',
  aRegarderPlusTard: '稍後觀看',
  effacerHistorique: '清除觀看記錄',
  videHistoriqueTitre: '最近沒有觀看的影片',
  videHistoriqueTexte: '你開啟的影片會顯示在這裡，並記住你停下的位置。',
  videPlusTardTitre: '目前沒有要看的影片',
  videPlusTardTexte: '從影片的「…」選單加入，稍後即可在這裡找到。',
} satisfies Catalog['historique']
