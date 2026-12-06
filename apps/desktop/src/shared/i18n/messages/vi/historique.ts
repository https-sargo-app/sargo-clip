import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Hôm nay',
  hier: 'Hôm qua',
  ajouteesRecemment: 'Mới thêm gần đây',
  enregistree: 'Đã quay {quand}',
  ajoutee: 'Đã thêm {quand}',
  vueEnEntier: 'Đã xem hết',
  arreteeA: 'Dừng ở {position} / {duree}',
  pasEncoreVue: 'Chưa xem',
  reprendre: 'Xem tiếp',
  revoir: 'Xem lại',
  lire: 'Phát',
  retirer: 'Bỏ “{title}”',
  maBibliotheque: 'Thư viện của tôi',
  historique: 'Lịch sử',
  aRegarderPlusTard: 'Xem sau',
  effacerHistorique: 'Xóa lịch sử',
  videHistoriqueTitre: 'Chưa xem video nào gần đây',
  videHistoriqueTexte: 'Các video bạn mở sẽ hiển thị ở đây, kèm theo chỗ bạn đã dừng xem.',
  videPlusTardTitre: 'Chưa có gì để xem',
  videPlusTardTexte: 'Thêm video từ menu “…” của video để tìm lại ở đây sau.',
} satisfies Catalog['historique']
