import type { Catalog } from '../../types'

export default {
  aujourdhui: 'วันนี้',
  hier: 'เมื่อวาน',
  ajouteesRecemment: 'เพิ่มล่าสุด',
  enregistree: 'บันทึก {quand}',
  ajoutee: 'เพิ่ม {quand}',
  vueEnEntier: 'ดูจบแล้ว',
  arreteeA: 'หยุดที่ {position} จาก {duree}',
  pasEncoreVue: 'ยังไม่ได้ดู',
  reprendre: 'ดูต่อ',
  revoir: 'ดูอีกครั้ง',
  lire: 'เล่น',
  retirer: 'นำ “{title}” ออก',
  maBibliotheque: 'คลังของฉัน',
  historique: 'ประวัติ',
  aRegarderPlusTard: 'ดูภายหลัง',
  effacerHistorique: 'ล้างประวัติ',
  videHistoriqueTitre: 'ไม่มีวิดีโอที่ดูเมื่อเร็วๆ นี้',
  videHistoriqueTexte: 'วิดีโอที่คุณเปิดจะแสดงที่นี่ พร้อมตำแหน่งที่คุณดูค้างไว้',
  videPlusTardTitre: 'ยังไม่มีอะไรให้ดู',
  videPlusTardTexte: 'เพิ่มวิดีโอจากเมนู “…” ของวิดีโอนั้น เพื่อกลับมาดูที่นี่ภายหลัง',
} satisfies Catalog['historique']
