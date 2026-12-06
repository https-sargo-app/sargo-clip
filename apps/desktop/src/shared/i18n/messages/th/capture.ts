import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { other: '{count} ภาพ' },
  nbAnnotations: { other: 'คำอธิบายประกอบ {count} รายการ' },
  captureSupprimee: 'ย้ายภาพหน้าจอไปที่ถังขยะแล้ว',
  aucuneCapture: 'ไม่มีภาพหน้าจอ',
  aucuneCaptureTexte: 'จับภาพบางส่วนของหน้าจอ ใส่คำอธิบายประกอบ แล้วแชร์ภาพได้ในคลิกเดียว',
  prendreCapture: 'จับภาพหน้าจอ',
  ouRaccourci: 'หรือ {keys}',
  supprimerCapture: 'ลบ “{title}”',
  supprimerCaptureTitre: 'ลบภาพหน้าจอนี้หรือไม่',
  supprimerCaptureTexte: 'ภาพพร้อมคำอธิบายประกอบจะถูกย้ายไปที่ถังขยะของคอมพิวเตอร์',
  annuler: 'ยกเลิก',
  supprimer: 'ลบ',

  // screens/capture/Zone.tsx
  choisirZone: 'เลือกพื้นที่ที่จะจับภาพ',
  glisserZone: 'ลากเพื่อเลือกพื้นที่',
  toutEcran: 'ทั้งหน้าจอ',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'กลับไปที่ภาพหน้าจอ',
  imageCopiee: 'คัดลอกภาพไปยังคลิปบอร์ดแล้ว',
  imageTelechargee: 'ดาวน์โหลดภาพแล้ว',
  telechargementEchoue: 'ดาวน์โหลดไม่สำเร็จ',
  echapRevenir: 'กด Esc เพื่อกลับไปที่ตัวแก้ไข',
  quitter: 'ออก',
  retourBibliotheque: 'กลับไปที่คลัง',
  enregistrementEnCours: 'กำลังบันทึก…',
  enregistree: 'บันทึกแล้ว',
  afficherDossier: 'แสดงในโฟลเดอร์',
  telechargerPng: 'ดาวน์โหลด .png',
  copierImage: 'คัดลอกภาพ',
  outilsAnnotation: 'เครื่องมือคำอธิบายประกอบ',
  couleur: 'สี{name}',
  annotations: 'คำอธิบายประกอบ',
  aucuneAnnotation: 'เลือกเครื่องมือทางซ้าย แล้ววาดลงบนภาพ การเบลอจะซ่อนข้อมูลที่ละเอียดอ่อน',
  supprimerAnnotation: 'ลบคำอธิบายประกอบ “{title}”',
  transformerVideo: 'เปลี่ยนเป็นวิดีโอ',
  transformerVideoTexte: 'อธิบายภาพหน้าจอนี้ด้วยเสียง: Sargo Clip จะแสดงภาพเต็มหน้าจอและเปิดตัวบันทึก',
  commenterVideo: 'อธิบายเป็นวิดีโอ',
  nouvelleCapture: 'ภาพหน้าจอใหม่',
  texteAnnotation: 'ข้อความของคำอธิบายประกอบ',
  votreTexte: 'ข้อความของคุณ',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'อ่านไม่ได้',
  canevasIndisponible: 'ไม่มีแคนวาส',
  exportImpossible: 'ส่งออกไม่ได้',
  bandeauInvitation: 'ดาวน์โหลดฟรี: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'ไม่สามารถเริ่มการบันทึกได้',
  enregistrementInterrompu: 'การบันทึกถูกขัดจังหวะ',
} satisfies Catalog['capture']
