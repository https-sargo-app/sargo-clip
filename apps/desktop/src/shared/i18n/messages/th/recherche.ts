import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'ชื่อ',
  trouveTag: 'แท็ก',
  trouveChapitre: 'บท',
  trouveTranscription: 'ข้อความถอดเสียง',

  // SearchDialog.tsx — dialog
  rechercher: 'ค้นหา',
  placeholder: 'ค้นหาวิดีโอ โฟลเดอร์ และข้อความถอดเสียง',
  effacer: 'ล้าง',
  fermer: 'ปิด',
  filtreTout: 'ทั้งหมด',
  filtreVideos: 'วิดีโอ',
  filtreDossiers: 'โฟลเดอร์',
  resultats: 'ผลลัพธ์',
  videos: 'วิดีโอ',
  recentes: 'ล่าสุด',
  dossiers: 'โฟลเดอร์',
  dossierNbVideos: { other: 'โฟลเดอร์ · {count} วิดีโอ' },
  aucunResultat: 'ไม่พบผลลัพธ์สำหรับ “{query}”',
  aucunResultatAide: 'การค้นหาครอบคลุมชื่อ โฟลเดอร์ บท #แท็ก และคำพูดในวิดีโอ',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'เลื่อนดู',
  ouvrir: 'เปิด',
  lireAuMoment: 'เล่นจากจุดที่พบ',
  fermerRaccourci: 'ปิด',
} satisfies Catalog['recherche']
