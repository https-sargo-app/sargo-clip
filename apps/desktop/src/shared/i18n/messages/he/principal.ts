import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — הקלטה פעילה',
  menuNouvelEnregistrement: 'הקלטה חדשה',
  menuCapture: 'צילום מסך',
  menuBibliotheque: 'ספרייה',
  menuQuitter: 'יציאה מ-Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'לא ניתן לצלם את המסך.',
  fenetreSansNom: 'חלון',
  choisirZone: 'יש לבחור את האזור להקלטה.',
  aucunEcran: 'אין מסך להקלטה.',
  choisirFenetre: 'יש לבחור את החלון להקלטה.',
  expediteurInconnu: 'שולח לא ידוע.',
  operationInconnue: 'פעולה לא ידועה.',
  erreurInterne: 'אירעה שגיאה. כדאי לנסות שוב בעוד רגע.',
  formatInconnu: 'פורמט לא ידוע.',

  // main/index.ts — file dialogs
  choisirImageFond: 'בחירת תמונת רקע',
  filtreImages: 'תמונות',
  telechargerCapture: 'הורדת הצילום',
  nomCaptureDefaut: 'צילום',
  filtreImagePng: 'תמונת PNG',
  importerVideo: 'ייבוא סרטון',
  filtreVideos: 'סרטונים',
  exporterVideo: 'ייצוא הסרטון',
  exporterGif: 'ייצוא (תמונה מונפשת)',
  exporterAudio: 'ייצוא (אודיו)',
  filtreVideo: 'וידאו',
  filtreImageAnimee: 'תמונה מונפשת',
  filtreAudio: 'אודיו',
  choisirDossierPartage: 'בחירת תיקיית שיתוף',
  choisirDossierPartageMessage:
    'יש לבחור תיקייה מסונכרנת (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'כתוביות',
  exporterSousTitres: 'ייצוא הכתוביות',
  filtreSousTitres: 'כתוביות SubRip',

  // main/sources.ts
  ecranIntegre: 'מסך מובנה',
  ecranNumero: 'מסך {n}',
  sourcePleinEcran: 'מסך מלא · {name}',
  sourceFenetre: 'חלון · {name}',

  // main/library.ts
  videoIntrouvable: 'הסרטון לא נמצא.',
  dossierIntrouvable: 'התיקייה לא נמצאה.',
  titreVide: 'הכותרת לא יכולה להיות ריקה.',
  chapitresInvalides: 'פרקים לא תקינים.',
  tagsInvalides: 'תגיות לא תקינות.',
  placerDansCorbeille: 'קודם יש להעביר את הסרטון לאשפה.',
  copieDe: 'עותק של {title}',
  nomDossierVide: 'יש לתת שם לתיקייה.',
  nomDossierTropLong: 'השם ארוך מדי (עד {max} תווים).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'הצילום הזה כבר לא קיים.',
  identifiantInvalide: 'מזהה לא תקין.',
  texteInvalide: 'טקסט לא תקין.',

  // main/updates.ts
  majServeurInjoignable: 'אין גישה לשרת העדכונים. כדאי לבדוק את החיבור.',
  majEchec: 'החיפוש אחר עדכונים נכשל.',

  // main/transcription.ts
  transcriptionAnnulee: 'התמלול בוטל.',
  modeleOccupe: 'יש להמתין לסיום התמלול הנוכחי לפני מחיקת המודל.',
  modeleAbsent: 'קודם יש להוריד את מודל התמלול.',
  transcriptionEchouee: 'התמלול נכשל.',
  telechargementModeleImpossible: 'ההורדה נכשלה. כדאי לבדוק את החיבור לאינטרנט ולנסות שוב.',

  // main/whisper/model.ts
  modeleErreurHttp: 'ההורדה נכשלה (שגיאה {status}).',
  modeleReponseVide: 'ההורדה נכשלה (תגובה ריקה).',
  modeleFichierInattendu: 'קובץ מודל לא צפוי.',
  modeleInterrompu: 'ההורדה נקטעה. כדאי לנסות שוב.',
  modeleAltere: 'קובץ המודל {file} פגום. כדאי לנסות שוב.',

  // main/whisper/engine.ts
  moteurArrete: 'מנוע התמלול הפסיק לפעול.',
  transcriptionEchoueeDetail: 'התמלול נכשל: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg אינו זמין לפלטפורמה הזו.',
  ffmpegEchec: 'ffmpeg נכשל (קוד {code}): {detail}',
  miniatureImpossible: 'לא ניתן ליצור תמונה ממוזערת: {detail}',
  pasDeSon: 'לסרטון הזה אין קול.',
  extractionSonImpossible: 'לא ניתן לחלץ את הקול: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'לא ניתן לקרוא את מידות הסרטון.',
  pasDeSousTitres: 'לסרטון הזה אין עדיין כתוביות.',
  policeIntrouvable: 'הגופן של הכתוביות לא נמצא.',
  sousTitresInvalides: 'כתוביות לא תקינות.',

  // main/montage.ts
  montageInvalide: 'עריכה לא תקינה.',
  garderUnClip: 'יש להשאיר לפחות קליפ אחד.',
  tropDeClips: 'יותר מדי קליפים.',
  clipInvalide: 'קליפ לא תקין.',
  choisirAutreVideo: 'יש לבחור סרטון אחר.',
  montageEnCours: 'עריכה כבר מתבצעת.',
  montageVide: 'העריכה ריקה.',
  clipIntrouvable: 'אחד הקליפים בעריכה לא נמצא.',
  montageEchec: 'העריכה נכשלה: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'המרת הסרטון נכשלה.',
  conversionEchoueeDetail: 'המרת הסרטון נכשלה. {detail}',
  enregistrementInacheve: 'ההקלטה לא הסתיימה כראוי.',
} satisfies Catalog['principal']
