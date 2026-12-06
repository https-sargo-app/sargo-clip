import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'การตั้งค่า',
  ongletGeneral: 'ทั่วไป',
  ongletEnregistrement: 'การบันทึก',
  ongletSousTitres: 'คำบรรยาย',
  ongletDonnees: 'ข้อมูล',
  ongletAPropos: 'เกี่ยวกับ',
  enregistrer: 'บันทึก',
  annuler: 'ยกเลิก',
  supprimer: 'ลบ',
  modificationsEnregistrees: 'บันทึกการเปลี่ยนแปลงแล้ว',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'ภาษา',
  langueOrdinateur: 'ภาษาของคอมพิวเตอร์',
  langueRedemarrage: 'ภาษาใหม่จะมีผลเมื่อรีสตาร์ท Sargo Clip',
  redemarrerMaintenant: 'รีสตาร์ทเดี๋ยวนี้',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'โฟลเดอร์แชร์',
  partageLead:
    'โฟลเดอร์ที่ซิงค์ (OneDrive, Google Drive, Dropbox, iCloud…) ซึ่ง “ส่งไปยังโฟลเดอร์แชร์ของฉัน” จะคัดลอกวิดีโอของคุณไปไว้',
  aucunDossier: 'ยังไม่ได้เลือกโฟลเดอร์',
  changerDossier: 'เปลี่ยนโฟลเดอร์…',
  choisirDossier: 'เลือกโฟลเดอร์…',
  retirer: 'นำออก',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'อัปเดต',
  majLead: 'เวอร์ชันใหม่จะเผยแพร่บนหน้า GitHub ของโปรเจกต์',
  majAuDemarrage: 'ตรวจหาเมื่อเริ่มโปรแกรม',
  majAuDemarrageAide: 'ขอเฉพาะหมายเลขเวอร์ชันล่าสุดเท่านั้น ไม่มีการส่งข้อมูลใดๆ',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'การบันทึก',
  recLead: 'การตั้งค่าที่ใช้กับการบันทึกใหม่ทุกครั้ง',
  qualiteVideo: 'คุณภาพวิดีโอ',
  qualiteAuto: 'อัตโนมัติ',
  qualiteAide: 'อัตโนมัติ: ความละเอียดของหน้าจอ สูงสุด 1440p ส่วน 4K จะได้ไฟล์ที่ใหญ่กว่า',
  compteARebours: 'นับถอยหลัง',
  compteAReboursAide: 'สามวินาทีก่อนเริ่ม',
  inverserCamera: 'กลับด้านกล้อง',
  inverserCameraAide: 'เอฟเฟกต์กระจกบนบับเบิล',
  sonOrdinateur: 'เสียงคอมพิวเตอร์',
  sonOrdinateurAide: 'บันทึกพร้อมไมโครโฟน (วิดีโอ เพลง การแจ้งเตือน)',
  surlignerClics: 'ไฮไลต์การคลิก',
  surlignerClicsAideMac: 'ในโหมดหน้าจอหรือพื้นที่ macOS จะขอสิทธิ์ “การตรวจสอบอินพุต”',
  surlignerClicsAide: 'ในโหมดหน้าจอหรือพื้นที่: วงกลมสีแดงทุกครั้งที่คลิก',
  zoomClics: 'ซูมตามการคลิก',
  zoomClicsAide: 'ในโหมดหน้าจอหรือพื้นที่: ระบบจะเสนอการซูมให้เมื่อตัดต่อ',
  masquerIcones: 'ซ่อนไอคอนบนเดสก์ท็อป',
  masquerIconesAide: 'ระหว่างการบันทึก และจะกลับมาเมื่อหยุด',
  raccourcisTitre: 'ปุ่มลัด',
  raccourciDemarrer: 'เริ่ม / หยุด',
  raccourciRepere: 'เพิ่มเครื่องหมาย (ระหว่างการบันทึก)',
  raccourciCapture: 'ภาพหน้าจอ',
  raccourciRechercher: 'ค้นหา',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'คำบรรยาย',
  sousTitresLead: 'ถอดเสียงบนคอมพิวเตอร์เครื่องนี้ โดยไม่ส่งเสียงออกไป',
  genererAuto: 'สร้างโดยอัตโนมัติ',
  genererAutoAide: 'ทันทีที่บันทึกเสร็จ เมื่อติดตั้งโมเดลแล้ว',
  langueParlee: 'ภาษาที่พูด',
  detecter: 'ตรวจหา',
  langueFr: 'ภาษาฝรั่งเศส',
  langueEn: 'ภาษาอังกฤษ',
  langueEs: 'ภาษาสเปน',
  langueDe: 'ภาษาเยอรมัน',
  langueIt: 'ภาษาอิตาลี',
  languePt: 'ภาษาโปรตุเกส',
  langueNl: 'ภาษาดัตช์',
  langueAr: 'ภาษาอาหรับ',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'ลบโมเดลถอดเสียงแล้ว',
  modeleTitre: 'โมเดลถอดเสียง',
  modeleLead: 'Whisper ดาวน์โหลดเพียงครั้งเดียว แล้วใช้งานแบบออฟไลน์',
  modeleTelechargement: 'กำลังดาวน์โหลด: {received} จาก {total}',
  modeleProgression: 'กำลังดาวน์โหลดโมเดล',
  annulerTelechargement: 'ยกเลิกการดาวน์โหลด',
  modeleInstalle: 'ติดตั้งแล้ว · {size}',
  supprimerModele: 'ลบโมเดล…',
  modeleNonInstalle: 'ยังไม่ได้ติดตั้ง · ต้องดาวน์โหลด {size}',
  telechargerModele: 'ดาวน์โหลดโมเดล',
  supprimerModeleTitre: 'ลบโมเดลถอดเสียงหรือไม่',
  supprimerModeleTexte: 'คำบรรยายที่สร้างไว้แล้วจะยังอยู่ ต้องดาวน์โหลดโมเดล ({size}) ใหม่เพื่อถอดเสียงวิดีโอใหม่',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'พื้นที่จัดเก็บ',
  stockageLead: 'วิดีโอของคุณอยู่ในคอมพิวเตอร์เครื่องนี้',
  stockageUtilise: { other: 'ใช้ไป {size} · {count} วิดีโอ' },
  ouvrirDossier: 'เปิดโฟลเดอร์',
  conservationTitre: 'การเก็บรักษา',
  conservationLead: 'วิดีโอที่เก็บถาวรจะย้ายไปที่ถังขยะหลังจากช่วงเวลานี้ แล้วถูกลบหลังจากนั้น 30 วัน',
  conservationLabel: 'ระยะเวลาเก็บวิดีโอที่เก็บถาวร',
  conservation6Mois: '6 เดือน',
  conservation1An: '1 ปี',
  conservation2Ans: '2 ปี',
  conservationJamais: 'ไม่มีกำหนด',

  // screens/reglages/Reglages.tsx — About
  version: 'เวอร์ชัน {version}',
  licenceTexte: 'แอปฟรีและโอเพนซอร์ส เผยแพร่โดย Sargo Digital ภายใต้สัญญาอนุญาต Apache 2.0',
  redemarrerInstaller: 'รีสตาร์ทและติดตั้ง',
  ouvrirPageProjet: 'เปิดหน้าโปรเจกต์',
  rechercherMaj: 'ตรวจหาอัปเดต',
  licencesTitre: 'สัญญาอนุญาตและซอร์สโค้ด',
  licencesLead:
    'Sargo Clip ใช้ซอฟต์แวร์โอเพนซอร์ส เช่น Electron, FFmpeg (สัญญาอนุญาต GPL) และ ONNX Runtime ซอร์สโค้ดของแอปและของ FFmpeg เปิดเผยต่อสาธารณะ',
  voirLicences: 'ดูสัญญาอนุญาต',
  codeSource: 'ซอร์สโค้ด',
  confidentialiteTitre: 'ความเป็นส่วนตัว',
  confidentialiteLead:
    'ไม่มีบัญชี ไม่มีสถิติการใช้งาน วิดีโอ ข้อความถอดเสียง และการตั้งค่าของคุณอยู่ในคอมพิวเตอร์เครื่องนี้ อินเทอร์เน็ตใช้เพื่อดาวน์โหลดโมเดลถอดเสียง (หากคุณยินยอม) และตรวจหาอัปเดต (ปิดได้) เท่านั้น',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'ยังไม่ได้ตรวจหาอัปเดตตั้งแต่เริ่มโปรแกรม',
  majEtatRecherche: 'กำลังตรวจหาเวอร์ชันใหม่…',
  majEtatAJour: 'คุณใช้เวอร์ชันล่าสุดอยู่แล้ว',
  majEtatDisponible: 'มีเวอร์ชัน {version} แล้ว กำลังดาวน์โหลด…',
  majEtatTelechargement: 'กำลังดาวน์โหลดเวอร์ชัน {version}: {percent}%',
  majEtatPrete: 'เวอร์ชัน {version} พร้อมแล้ว รีสตาร์ทเพื่อติดตั้ง',
  majEtatNonPrisEnCharge: 'การอัปเดตอัตโนมัติใช้ได้ในแอปที่ติดตั้งแล้ว ดาวน์โหลดเวอร์ชันใหม่ได้จากหน้าโปรเจกต์',
} satisfies Catalog['reglages']
