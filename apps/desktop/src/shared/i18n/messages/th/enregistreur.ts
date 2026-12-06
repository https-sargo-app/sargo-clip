import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'ยกเลิก',
  termine: 'เสร็จสิ้น',
  fermer: 'ปิด',
  camera: 'กล้อง',
  apercuCamera: 'ภาพตัวอย่างจากกล้อง',
  niveauMicro: 'ระดับเสียงไมโครโฟน',
  notesOrateur: 'โน้ตผู้บรรยาย',
  couleurLibre: 'สีกำหนดเอง',
  aucuneCamera: 'ไม่พบกล้อง',
  pourcentage: '{value}%',
  secondes: '{seconds} วิ',

  // Blur.tsx
  flouTitre: 'พื้นที่ที่จะเบลอ',
  flouChoisirZones: 'เลือกพื้นที่ที่จะเบลอ',
  zoneFloutee: 'พื้นที่ที่เบลอ',
  retirerZoneFloutee: 'นำพื้นที่ที่เบลอ {number} ออก',
  flouMaximum: { other: 'ไม่เกิน {count} พื้นที่' },
  flouConsigne: 'ลากเพื่อเลือกพื้นที่ที่จะเบลอ',
  toutEffacer: 'ล้างทั้งหมด',

  // Bubble.tsx
  bulleTitre: 'บับเบิลกล้อง',
  afficherCamera: 'แสดงกล้อง',
  tailleEtFormeBulle: 'ขนาดและรูปทรงของบับเบิล',
  tailleBulle: 'ขนาดบับเบิล',
  reglagesCamera: 'การตั้งค่ากล้อง',
  fermerPanneauCamera: 'ปิดแผงกล้อง',
  forme: 'รูปทรง',
  filtre: 'ฟิลเตอร์',
  arrierePlan: 'พื้นหลัง',
  aucunArrierePlan: 'ไม่มีพื้นหลัง',
  flouLeger: 'เบลอเล็กน้อย',
  flouFort: 'เบลอมาก',
  fondGrisClair: 'พื้นหลังสีเทาอ่อน',
  fondGris: 'พื้นหลังสีเทา',
  fondNoir: 'พื้นหลังสีดำ',
  imageArrierePlan: 'ภาพพื้นหลัง…',
  preparationDetourage: 'กำลังเตรียมการตัดพื้นหลัง…',
  arrierePlansIndisponibles: 'พื้นหลังใช้ไม่ได้บนคอมพิวเตอร์เครื่องนี้ (ต้องใช้การเร่งกราฟิก)',
  effetMiroir: 'เอฟเฟกต์กระจก',

  // CameraStage.tsx
  cameraSeule: 'กล้องเท่านั้น',
  imageCamera: 'ภาพจากกล้อง',
  quitterPleinEcran: 'ออกจากโหมดเต็มหน้าจอ',
  pleinEcran: 'เต็มหน้าจอ',

  // Controls.tsx
  controlesEnregistrement: 'ตัวควบคุมการบันทึก',
  arreterEtTerminer: 'หยุดและเสร็จสิ้น',
  reprendre: 'ทำต่อ',
  pause: 'หยุดชั่วคราว',
  revenirEtRogner: 'ย้อนกลับและตัดแต่ง',
  dureeEnregistree: 'ระยะเวลาที่บันทึก',
  microMuetDetail: 'ไม่มีเสียงเข้ามา: ตรวจสอบว่าไมโครโฟนไม่ได้ปิดเสียงหรือถอดสายอยู่',
  microMuet: 'ไมโครโฟนเงียบ?',
  ajouterRepere: 'เพิ่มเครื่องหมาย',
  ajouterRepereRaccourci: 'เพิ่มเครื่องหมาย ({keys})',
  repereAjoute: 'เพิ่มเครื่องหมาย {number} แล้ว',
  dessinerEcran: 'วาดบนหน้าจอ',
  recommencer: 'เริ่มใหม่',
  annulerEtSupprimer: 'ยกเลิกและลบ',

  // Draw.tsx
  dessinEcran: 'การวาดบนหน้าจอ',
  outilsDessin: 'เครื่องมือวาด',

  // Notes.tsx
  notes: 'โน้ต',
  terminer: 'เสร็จสิ้น',
  modifier: 'แก้ไข',
  fermerNotes: 'ปิดโน้ต',
  texteNotes: 'ข้อความโน้ต',
  notesExemple: '# บทนำ\nเขียนโน้ตของคุณที่นี่ บรรทัดที่ขึ้นต้นด้วย # จะกลายเป็นหัวข้อ',
  aucuneNote: 'ไม่มีโน้ต เลือก “แก้ไข” เพื่อเขียน',
  pauseDefilement: 'หยุดการเลื่อนชั่วคราว',
  lancerDefilement: 'เริ่มเลื่อน',
  vitesse: 'ความเร็ว',
  vitesseDefilement: 'ความเร็วในการเลื่อน',

  // Ready.tsx
  videoPrete: 'วิดีโอของคุณพร้อมแล้ว',
  enregistreeLocalement: 'บันทึกไว้ในคอมพิวเตอร์เครื่องนี้ในรูปแบบ MP4',
  afficherDansDossier: 'แสดงในโฟลเดอร์',
  ouvrirVideo: 'เปิดวิดีโอ',
  partager: 'แชร์',
  refaireEnregistrement: 'บันทึกใหม่อีกครั้ง',
  finalisation: 'กำลังสร้างวิดีโอให้เสร็จ…',
  conversionLocale: 'กำลังแปลงเป็น MP4 บนคอมพิวเตอร์เครื่องนี้',
  conversionVideo: 'การแปลงวิดีโอ',

  // RecordZone.tsx
  choisirZone: 'เลือกพื้นที่ที่จะบันทึก',
  zoneConsigne: 'ลากเพื่อเลือกพื้นที่ที่จะบันทึก',

  // Studio.tsx
  fondStudio: 'พื้นหลังสตูดิโอ',
  choisirFenetre: 'เลือกหน้าต่างที่จะบันทึก',
  choisirFenetreNommee: 'เลือก “{name}”',
  enregistrerFenetreNommee: 'บันทึกหน้าต่าง “{name}”',
  fenetresOuvertes: 'หน้าต่างที่เปิดอยู่',
  rechercheFenetres: 'กำลังค้นหาหน้าต่าง…',
  fenetreConsigne: 'วางเมาส์เหนือหน้าต่าง แล้วคลิกเพื่อบันทึก',
  fenetreChoisie: 'หน้าต่างที่เลือก',

  // Trim.tsx
  secondesRognees: 'ตัดแต่งแล้ว {seconds} วิ',
  retablir: 'กู้คืน',
  reprendreEnregistrement: 'บันทึกต่อ',
  rognerFin: 'ตัดแต่งช่วงท้ายของการบันทึก',
  dureeARogner: 'ระยะเวลาที่จะตัดแต่ง',
  quitter: 'ออก',
  rognerResume: 'จะถูกตัดแต่ง · กู้คืนได้จนกว่าจะหยุดบันทึก',
  rogner: 'ตัดแต่ง',
} satisfies Catalog['enregistreur']
