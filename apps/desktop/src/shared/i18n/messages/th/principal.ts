import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — กำลังบันทึก',
  menuNouvelEnregistrement: 'การบันทึกใหม่',
  menuCapture: 'ภาพหน้าจอ',
  menuBibliotheque: 'คลัง',
  menuQuitter: 'ออกจาก Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'จับภาพหน้าจอไม่ได้',
  fenetreSansNom: 'หน้าต่าง',
  choisirZone: 'เลือกพื้นที่ที่จะบันทึก',
  aucunEcran: 'ไม่มีหน้าจอให้บันทึก',
  choisirFenetre: 'เลือกหน้าต่างที่จะบันทึก',
  expediteurInconnu: 'ไม่รู้จักผู้ส่ง',
  operationInconnue: 'ไม่รู้จักการดำเนินการ',
  erreurInterne: 'เกิดข้อผิดพลาด โปรดลองอีกครั้งในอีกสักครู่',
  formatInconnu: 'ไม่รู้จักรูปแบบ',

  // main/index.ts — file dialogs
  choisirImageFond: 'เลือกภาพพื้นหลัง',
  filtreImages: 'ภาพ',
  telechargerCapture: 'ดาวน์โหลดภาพหน้าจอ',
  nomCaptureDefaut: 'ภาพหน้าจอ',
  filtreImagePng: 'ภาพ PNG',
  importerVideo: 'นำเข้าวิดีโอ',
  filtreVideos: 'วิดีโอ',
  exporterVideo: 'ส่งออกวิดีโอ',
  exporterGif: 'ส่งออก (ภาพเคลื่อนไหว)',
  exporterAudio: 'ส่งออก (เสียง)',
  filtreVideo: 'วิดีโอ',
  filtreImageAnimee: 'ภาพเคลื่อนไหว',
  filtreAudio: 'เสียง',
  choisirDossierPartage: 'เลือกโฟลเดอร์แชร์',
  choisirDossierPartageMessage: 'เลือกโฟลเดอร์ที่ซิงค์ (OneDrive, Google Drive, Dropbox, iCloud…)',
  nomSousTitresDefaut: 'คำบรรยาย',
  exporterSousTitres: 'ส่งออกคำบรรยาย',
  filtreSousTitres: 'คำบรรยาย SubRip',

  // main/sources.ts
  ecranIntegre: 'หน้าจอในตัว',
  ecranNumero: 'หน้าจอ {n}',
  sourcePleinEcran: 'เต็มหน้าจอ · {name}',
  sourceFenetre: 'หน้าต่าง · {name}',

  // main/library.ts
  videoIntrouvable: 'ไม่พบวิดีโอ',
  dossierIntrouvable: 'ไม่พบโฟลเดอร์',
  titreVide: 'ชื่อต้องไม่ว่างเปล่า',
  chapitresInvalides: 'บทไม่ถูกต้อง',
  tagsInvalides: 'แท็กไม่ถูกต้อง',
  placerDansCorbeille: 'ย้ายวิดีโอไปที่ถังขยะก่อน',
  copieDe: 'สำเนาของ {title}',
  nomDossierVide: 'ตั้งชื่อโฟลเดอร์',
  nomDossierTropLong: 'ชื่อยาวเกินไป (ไม่เกิน {max} อักขระ)',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'ภาพหน้าจอนี้ไม่มีอยู่แล้ว',
  identifiantInvalide: 'รหัสไม่ถูกต้อง',
  texteInvalide: 'ข้อความไม่ถูกต้อง',

  // main/updates.ts
  majServeurInjoignable: 'ติดต่อเซิร์ฟเวอร์อัปเดตไม่ได้ โปรดตรวจสอบการเชื่อมต่อ',
  majEchec: 'ตรวจหาอัปเดตไม่สำเร็จ',

  // main/transcription.ts
  transcriptionAnnulee: 'ยกเลิกการถอดเสียงแล้ว',
  modeleOccupe: 'รอให้การถอดเสียงที่กำลังทำอยู่เสร็จก่อนลบโมเดล',
  modeleAbsent: 'ดาวน์โหลดโมเดลถอดเสียงก่อน',
  transcriptionEchouee: 'ถอดเสียงไม่สำเร็จ',
  telechargementModeleImpossible: 'ดาวน์โหลดไม่ได้ ตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองอีกครั้ง',

  // main/whisper/model.ts
  modeleErreurHttp: 'ดาวน์โหลดไม่ได้ (ข้อผิดพลาด {status})',
  modeleReponseVide: 'ดาวน์โหลดไม่ได้ (การตอบกลับว่างเปล่า)',
  modeleFichierInattendu: 'ไฟล์โมเดลไม่ตรงตามที่คาดไว้',
  modeleInterrompu: 'การดาวน์โหลดถูกขัดจังหวะ โปรดลองอีกครั้ง',
  modeleAltere: 'ไฟล์ {file} ของโมเดลเสียหาย โปรดลองอีกครั้ง',

  // main/whisper/engine.ts
  moteurArrete: 'เอนจินถอดเสียงหยุดทำงาน',
  transcriptionEchoueeDetail: 'ถอดเสียงไม่สำเร็จ: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg ไม่พร้อมใช้งานบนแพลตฟอร์มนี้',
  ffmpegEchec: 'ffmpeg ทำงานไม่สำเร็จ (รหัส {code}): {detail}',
  miniatureImpossible: 'สร้างภาพย่อไม่ได้: {detail}',
  pasDeSon: 'วิดีโอนี้ไม่มีเสียง',
  extractionSonImpossible: 'แยกเสียงไม่ได้: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'อ่านขนาดของวิดีโอไม่ได้',
  pasDeSousTitres: 'วิดีโอนี้ยังไม่มีคำบรรยาย',
  policeIntrouvable: 'ไม่พบแบบอักษรของคำบรรยาย',
  sousTitresInvalides: 'คำบรรยายไม่ถูกต้อง',

  // main/montage.ts
  montageInvalide: 'การตัดต่อไม่ถูกต้อง',
  garderUnClip: 'ต้องมีอย่างน้อยหนึ่งคลิป',
  tropDeClips: 'คลิปมากเกินไป',
  clipInvalide: 'คลิปไม่ถูกต้อง',
  choisirAutreVideo: 'เลือกวิดีโออื่น',
  montageEnCours: 'กำลังตัดต่ออยู่แล้ว',
  montageVide: 'การตัดต่อว่างเปล่า',
  clipIntrouvable: 'ไม่พบคลิปหนึ่งในการตัดต่อ',
  montageEchec: 'ตัดต่อไม่สำเร็จ: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'แปลงวิดีโอไม่สำเร็จ',
  conversionEchoueeDetail: 'แปลงวิดีโอไม่สำเร็จ {detail}',
  enregistrementInacheve: 'การบันทึกสิ้นสุดไม่สมบูรณ์',
} satisfies Catalog['principal']
