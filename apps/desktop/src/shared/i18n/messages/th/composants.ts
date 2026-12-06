import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'เลือก “{title}”',
  actions: 'การทำงาน',
  actionsPour: 'การทำงานสำหรับ “{title}”',
  partager: 'แชร์…',
  renommer: 'เปลี่ยนชื่อ',
  deplacerVers: 'ย้ายไปที่…',
  dupliquer: 'ทำสำเนา',
  afficherDansDossier: 'แสดงในโฟลเดอร์',
  desarchiver: 'เลิกเก็บถาวร',
  archiver: 'เก็บถาวร',
  supprimer: 'ลบ',

  // toast.tsx
  annulerToast: 'เลิกทำ',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'ยกเลิก',

  // captions.ts
  styleClassique: 'คลาสสิก',
  styleContour: 'เส้นขอบ',
  styleMotAMot: 'ทีละคำ',
  styleReseaux: 'โซเชียล',
  styleMinimal: 'มินิมอล',
  styleBandeau: 'แถบ',
  positionHaut: 'บน',
  positionMilieu: 'กลาง',
  positionBas: 'ล่าง',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'ยังไม่มีคำบรรยาย',
  transcriptionLocale: 'การถอดเสียงทำบนคอมพิวเตอร์ของคุณ จากนั้นคุณจะตรวจแก้แต่ละบรรทัดและส่งออกเป็น .srt ได้',
  transcription: 'การถอดเสียง',
  enAttenteModele: 'กำลังรอโมเดล…',
  enAttente: 'กำลังรอ…',
  transcriptionPourcentage: 'กำลังถอดเสียง… {percent}%',
  genererSousTitres: 'สร้างคำบรรยาย',

  // ModelDialog.tsx
  transcriptionActivee: 'เปิดใช้การถอดเสียงแล้ว',
  activerTranscription: 'เปิดใช้การถอดเสียง',
  activerTranscriptionDescription: 'คำบรรยายสร้างขึ้นบนคอมพิวเตอร์ของคุณ วิดีโอของคุณจะไม่ถูกส่งขึ้นออนไลน์',
  continuerArrierePlan: 'ทำต่อในเบื้องหลัง',
  annulerTelechargement: 'ยกเลิกการดาวน์โหลด',
  plusTard: 'ภายหลัง',
  telechargerTaille: 'ดาวน์โหลด ({size})',
  modeleUneFois:
    'โมเดลรู้จำเสียงพูด Whisper (OpenAI, โอเพนซอร์ส) จะดาวน์โหลดเพียงครั้งเดียว จากนั้นทุกอย่างทำงานแบบออฟไลน์',
  modeleLangue: 'ตรวจหาภาษาโดยอัตโนมัติ คำบรรยายแก้ไขได้และส่งออกเป็น .srt ได้',
  modeleDuree: 'วิดีโอความยาว 5 นาทีใช้เวลาถอดเสียงไม่กี่นาที ขึ้นอยู่กับคอมพิวเตอร์ของคุณ',
  telechargementModele: 'กำลังดาวน์โหลดโมเดล',
  telechargementAvancement: 'กำลังดาวน์โหลด… {received} จาก {total}',

  // useVideoActions.tsx
  videosArchivees: { other: 'เก็บถาวรวิดีโอแล้ว {count} รายการ' },
  videosDesarchivees: { other: 'เลิกเก็บถาวรวิดีโอแล้ว {count} รายการ' },
  videosSupprimees: { other: 'ลบวิดีโอแล้ว {count} รายการ' },
  videoRenommee: 'เปลี่ยนชื่อวิดีโอแล้ว',
  videoDupliquee: 'ทำสำเนาวิดีโอแล้ว',
  fermer: 'ปิด',
  enregistrer: 'บันทึก',
  renommerVideo: 'เปลี่ยนชื่อวิดีโอ',
  titre: 'ชื่อ',
  deplacerVersDossier: 'ย้ายไปที่โฟลเดอร์',
  nbVideosADeplacer: { other: '{count} วิดีโอ' },
  deplaceVers: 'ย้ายไปที่ “{name}” แล้ว',
  retireDuDossier: 'นำออกจากโฟลเดอร์แล้ว',
  deplacer: 'ย้าย',
  dossier: 'โฟลเดอร์',
  aucunDossier: 'ไม่มีโฟลเดอร์',
  creerDossierDabord: 'สร้างโฟลเดอร์ก่อนด้วย “โฟลเดอร์ใหม่”',
  supprimerVideo: 'ลบ “{title}” หรือไม่',
  supprimerVideos: { other: 'ลบวิดีโอ {count} รายการหรือไม่' },
  supprimerDescription: 'วิดีโอจะอยู่ในถังขยะ 30 วันก่อนถูกลบอย่างถาวร',
  nouveauDossier: 'โฟลเดอร์ใหม่',
  nomDossier: 'ชื่อโฟลเดอร์',
  creer: 'สร้าง',
  dossierCree: 'สร้างโฟลเดอร์แล้ว',
} satisfies Catalog['composants']
