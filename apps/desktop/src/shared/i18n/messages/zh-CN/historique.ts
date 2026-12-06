import type { Catalog } from '../../types'

export default {
  aujourdhui: '今天',
  hier: '昨天',
  ajouteesRecemment: '最近添加',
  enregistree: '{quand}录制',
  ajoutee: '{quand}添加',
  vueEnEntier: '已看完',
  arreteeA: '停在 {position} / {duree}',
  pasEncoreVue: '尚未观看',
  reprendre: '继续观看',
  revoir: '重看',
  lire: '播放',
  retirer: '移除“{title}”',
  maBibliotheque: '我的资料库',
  historique: '历史记录',
  aRegarderPlusTard: '稍后观看',
  effacerHistorique: '清除历史记录',
  videHistoriqueTitre: '最近没有观看视频',
  videHistoriqueTexte: '你打开的视频会显示在这里，并记住你停下的位置。',
  videPlusTardTitre: '暂时没有要看的视频',
  videPlusTardTexte: '从视频的“…”菜单中添加，稍后即可在这里找到。',
} satisfies Catalog['historique']
