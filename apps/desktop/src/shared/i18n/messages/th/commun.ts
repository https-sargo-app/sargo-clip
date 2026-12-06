import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'ไม่มี',
  flouZones: { other: '{count} พื้นที่' },

  // shared/share.ts
  nomVideoDefaut: 'วิดีโอ',
  fichierExtrait: 'คลิป',
  fichierCarre: 'จัตุรัส',
  fichierSousTitres: 'คำบรรยาย',
  tailleGo: '{size} GB',
  tailleMo: '{size} MB',

  // shared/settings.ts
  tailleKo: '{size} KB',

  // shared/capture.ts
  outilSelection: 'เลือก',
  outilFleche: 'ลูกศร',
  outilCadre: 'กรอบ',
  outilTexte: 'ข้อความ',
  outilNumero: 'หมายเลข',
  outilFlou: 'เบลอ',
  outilSurligner: 'ไฮไลต์',
  couleurCaptureRouge: 'แดง',
  couleurCaptureBleu: 'น้ำเงิน',
  couleurCaptureJaune: 'เหลือง',
  couleurCaptureNoir: 'ดำ',
  annotationFleche: 'ลูกศร',
  annotationCadre: 'กรอบ',
  annotationRectangle: 'สี่เหลี่ยมผืนผ้า',
  annotationSurlignage: 'ไฮไลต์',
  annotationSurligneur: 'ปากกาไฮไลต์',
  annotationZoneMasquee: 'พื้นที่ที่ซ่อน',
  annotationFlouDetail: 'เบลอ · อ่านไม่ออกในภาพที่ส่งออก',
  annotationTexteVide: 'ข้อความว่าง',
  annotationTexte: 'ข้อความ',
  annotationNumeroTitre: 'หมายเลข {n}',
  annotationNumero: 'หมายเลข',
  titreCapture: 'ภาพหน้าจอ {date} เวลา {time}',

  // shared/drawing.ts
  dessinStylo: 'ปากกา',
  dessinFleche: 'ลูกศร',
  dessinGomme: 'ยางลบ',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'แดง',
  couleurNoir: 'ดำ',
  couleurBlanc: 'ขาว',
  couleurGris: 'เทา',
  couleurGrisClair: 'เทาอ่อน',

  // shared/backdrop.ts
  fondCraie: 'ชอล์ก',
  fondPapier: 'กระดาษ',
  fondArdoise: 'หินชนวน',
  fondBraise: 'ถ่านแดง',
  fondTrame: 'ลายสาน',
  fondCiel: 'ท้องฟ้า',
  fondAcier: 'เหล็ก',
  fondPeche: 'พีช',
  fondNuit: 'ราตรี',

  // shared/bubble.ts
  formeRond: 'วงกลม',
  formeCarre: 'จัตุรัส',
  formePaysage: 'แนวนอน',
  formePortrait: 'แนวตั้ง',
  filtreAucun: 'ไม่มี',
  filtreLumineux: 'สว่าง',
  filtreChaud: 'อบอุ่น',
  filtreFroid: 'เย็น',
  filtreNoirEtBlanc: 'ขาวดำ',

  // shared/titles.ts
  titreEnregistrement: 'การบันทึก {date} เวลา {time}',

  // shared/brand.ts
  mentionCredit: 'สร้างโดย Sargo Digital',
  mentionAppel: 'ดาวน์โหลดฟรี',

  // shared/chapters.ts
  repere: 'เครื่องหมาย {n}',
  chapitreSansTitre: 'ไม่มีชื่อ',
  chapitreIntroduction: 'บทนำ',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'ภาษาฝรั่งเศส',
  langueEn: 'ภาษาอังกฤษ',
  langueEs: 'ภาษาสเปน',
  langueDe: 'ภาษาเยอรมัน',
  langueIt: 'ภาษาอิตาลี',
  languePt: 'ภาษาโปรตุเกส',
  langueNl: 'ภาษาดัตช์',
  langueAr: 'ภาษาอาหรับ',
} satisfies Catalog['commun']
