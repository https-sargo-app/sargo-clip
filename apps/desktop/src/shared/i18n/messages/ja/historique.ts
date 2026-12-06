import type { Catalog } from '../../types'

export default {
  aujourdhui: '今日',
  hier: '昨日',
  ajouteesRecemment: '最近追加した項目',
  enregistree: '録画：{quand}',
  ajoutee: '追加：{quand}',
  vueEnEntier: '視聴済み',
  arreteeA: '{position} / {duree} で停止',
  pasEncoreVue: '未視聴',
  reprendre: '続きから再生',
  revoir: 'もう一度見る',
  lire: '再生',
  retirer: '「{title}」を取り除く',
  maBibliotheque: 'マイライブラリ',
  historique: '履歴',
  aRegarderPlusTard: '後で見る',
  effacerHistorique: '履歴を消去',
  videHistoriqueTitre: '最近見たビデオはありません',
  videHistoriqueTexte: '開いたビデオは、停止した位置とともにここに表示されます。',
  videPlusTardTitre: '後で見るビデオはありません',
  videPlusTardTexte: 'ビデオの「…」メニューから追加すると、後でここから見られます。',
} satisfies Catalog['historique']
