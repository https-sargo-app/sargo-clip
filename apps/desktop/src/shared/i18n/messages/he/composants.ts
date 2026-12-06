import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'בחירת "{title}"',
  actions: 'פעולות',
  actionsPour: 'פעולות עבור "{title}"',
  partager: 'שיתוף…',
  renommer: 'שינוי שם',
  deplacerVers: 'העברה אל…',
  dupliquer: 'שכפול',
  afficherDansDossier: 'הצגה בתיקייה',
  desarchiver: 'הוצאה מהארכיון',
  archiver: 'העברה לארכיון',
  supprimer: 'מחיקה',

  // toast.tsx
  annulerToast: 'ביטול פעולה',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'ביטול',

  // captions.ts
  styleClassique: 'קלאסי',
  styleContour: 'קו מתאר',
  styleMotAMot: 'מילה אחר מילה',
  styleReseaux: 'רשתות',
  styleMinimal: 'מינימלי',
  styleBandeau: 'פס',
  positionHaut: 'למעלה',
  positionMilieu: 'באמצע',
  positionBas: 'למטה',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'אין עדיין כתוביות',
  transcriptionLocale: 'התמלול מתבצע במחשב שלך. אחר כך אפשר לתקן כל שורה ולייצא אותה כקובץ SRT.',
  transcription: 'תמלול',
  enAttenteModele: 'ממתין למודל…',
  enAttente: 'ממתין…',
  transcriptionPourcentage: 'מתמלל… {percent}%',
  genererSousTitres: 'יצירת כתוביות',

  // ModelDialog.tsx
  transcriptionActivee: 'התמלול הופעל',
  activerTranscription: 'הפעלת תמלול',
  activerTranscriptionDescription: 'הכתוביות נוצרות במחשב שלך. הסרטונים שלך לעולם לא נשלחים לרשת.',
  continuerArrierePlan: 'המשך ברקע',
  annulerTelechargement: 'ביטול ההורדה',
  plusTard: 'אחר כך',
  telechargerTaille: 'הורדה ({size})',
  modeleUneFois:
    'מודל זיהוי הדיבור Whisper (של OpenAI, קוד פתוח) מורד פעם אחת בלבד, ואז הכול עובד ללא חיבור לרשת.',
  modeleLangue: 'השפה מזוהה אוטומטית, והכתוביות ניתנות לעריכה ולייצוא כקובץ SRT.',
  modeleDuree: 'סרטון של 5 דקות מתומלל תוך כמה דקות, בהתאם למחשב שלך.',
  telechargementModele: 'הורדת המודל',
  telechargementAvancement: 'מוריד… {received} מתוך {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: '{count} סרטון הועבר לארכיון',
    two: '{count} סרטונים הועברו לארכיון',
    other: '{count} סרטונים הועברו לארכיון',
  },
  videosDesarchivees: {
    one: '{count} סרטון הוצא מהארכיון',
    two: '{count} סרטונים הוצאו מהארכיון',
    other: '{count} סרטונים הוצאו מהארכיון',
  },
  videosSupprimees: {
    one: '{count} סרטון נמחק',
    two: '{count} סרטונים נמחקו',
    other: '{count} סרטונים נמחקו',
  },
  videoRenommee: 'שם הסרטון שונה',
  videoDupliquee: 'הסרטון שוכפל',
  fermer: 'סגירה',
  enregistrer: 'שמירה',
  renommerVideo: 'שינוי שם הסרטון',
  titre: 'כותרת',
  deplacerVersDossier: 'העברה לתיקייה',
  nbVideosADeplacer: { one: '{count} סרטון', two: '{count} סרטונים', other: '{count} סרטונים' },
  deplaceVers: 'הועבר אל "{name}"',
  retireDuDossier: 'הוסר מהתיקייה',
  deplacer: 'העברה',
  dossier: 'תיקייה',
  aucunDossier: 'ללא תיקייה',
  creerDossierDabord: 'קודם צריך ליצור תיקייה עם "תיקייה חדשה".',
  supprimerVideo: 'למחוק את "{title}"?',
  supprimerVideos: {
    one: 'למחוק {count} סרטון?',
    two: 'למחוק {count} סרטונים?',
    other: 'למחוק {count} סרטונים?',
  },
  supprimerDescription: 'הסרטון נשאר באשפה 30 יום לפני מחיקה לצמיתות.',
  nouveauDossier: 'תיקייה חדשה',
  nomDossier: 'שם התיקייה',
  creer: 'יצירה',
  dossierCree: 'התיקייה נוצרה',
} satisfies Catalog['composants']
