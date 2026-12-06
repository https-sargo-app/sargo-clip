import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'הגדרות',
  ongletGeneral: 'כללי',
  ongletEnregistrement: 'הקלטה',
  ongletSousTitres: 'כתוביות',
  ongletDonnees: 'נתונים',
  ongletAPropos: 'אודות',
  enregistrer: 'שמירה',
  annuler: 'ביטול',
  supprimer: 'מחיקה',
  modificationsEnregistrees: 'השינויים נשמרו',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'שפה',
  langueOrdinateur: 'שפת המחשב',
  langueRedemarrage: 'השפה החדשה תחול בהפעלה הבאה של Sargo Clip.',
  redemarrerMaintenant: 'הפעלה מחדש עכשיו',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'תיקיית שיתוף',
  partageLead:
    'תיקייה מסונכרנת (OneDrive, Google Drive, Dropbox, iCloud…) שאליה "שליחה לתיקיית השיתוף שלי" מעתיקה את הסרטונים שלך.',
  aucunDossier: 'לא נבחרה תיקייה.',
  changerDossier: 'החלפת תיקייה…',
  choisirDossier: 'בחירת תיקייה…',
  retirer: 'הסרה',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'עדכונים',
  majLead: 'גרסאות חדשות מתפרסמות בדף ה-GitHub של הפרויקט.',
  majAuDemarrage: 'בדיקה בהפעלה',
  majAuDemarrageAide: 'רק מספר הגרסה האחרונה מתבקש; שום מידע לא נשלח.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'הקלטה',
  recLead: 'הגדרות שחלות על כל הקלטה חדשה.',
  qualiteVideo: 'איכות וידאו',
  qualiteAuto: 'אוטומטי',
  qualiteAide: 'אוטומטי: רזולוציית המסך, עד 1440p. 4K יוצר קבצים כבדים יותר.',
  compteARebours: 'ספירה לאחור',
  compteAReboursAide: 'שלוש שניות לפני ההתחלה',
  inverserCamera: 'היפוך המצלמה',
  inverserCameraAide: 'אפקט מראה על הבועה',
  sonOrdinateur: 'צליל המחשב',
  sonOrdinateurAide: 'מוקלט יחד עם המיקרופון (סרטונים, מוזיקה, התראות)',
  surlignerClics: 'הדגשת לחיצות',
  surlignerClicsAideMac: 'במצב מסך או אזור. macOS מבקש את ההרשאה "ניטור קלט".',
  surlignerClicsAide: 'במצב מסך או אזור: עיגול אדום בכל לחיצה',
  zoomClics: 'זום על לחיצות',
  zoomClicsAide: 'במצב מסך או אזור: הצעות לזום יוצגו לך בעריכה',
  masquerIcones: 'הסתרת הצלמיות בשולחן העבודה',
  masquerIconesAide: 'במהלך ההקלטה; הן חוזרות בעצירה',
  raccourcisTitre: 'קיצורי מקלדת',
  raccourciDemarrer: 'התחלה / עצירה',
  raccourciRepere: 'הוספת סמן (במהלך ההקלטה)',
  raccourciCapture: 'צילום מסך',
  raccourciRechercher: 'חיפוש',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'כתוביות',
  sousTitresLead: 'תמלול במחשב הזה, בלי לשלוח את האודיו.',
  genererAuto: 'יצירה אוטומטית',
  genererAutoAide: 'מיד בסיום ההקלטה, לאחר התקנת המודל',
  langueParlee: 'שפת הדיבור',
  detecter: 'זיהוי',
  langueFr: 'צרפתית',
  langueEn: 'אנגלית',
  langueEs: 'ספרדית',
  langueDe: 'גרמנית',
  langueIt: 'איטלקית',
  languePt: 'פורטוגזית',
  langueNl: 'הולנדית',
  langueAr: 'ערבית',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'מודל התמלול נמחק',
  modeleTitre: 'מודל תמלול',
  modeleLead: 'Whisper, מורד פעם אחת ואז פועל ללא חיבור לרשת.',
  modeleTelechargement: 'הורדה: {received} מתוך {total}',
  modeleProgression: 'הורדת המודל',
  annulerTelechargement: 'ביטול ההורדה',
  modeleInstalle: 'מותקן · {size}',
  supprimerModele: 'מחיקת המודל…',
  modeleNonInstalle: 'לא מותקן · {size} להורדה',
  telechargerModele: 'הורדת המודל',
  supprimerModeleTitre: 'למחוק את מודל התמלול?',
  supprimerModeleTexte:
    'כתוביות שכבר נוצרו נשמרות. כדי לתמלל סרטונים חדשים יהיה צורך להוריד שוב את המודל ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'אחסון',
  stockageLead: 'הסרטונים שלך נשארים במחשב הזה.',
  stockageUtilise: {
    one: '{size} בשימוש · {count} סרטון',
    two: '{size} בשימוש · {count} סרטונים',
    other: '{size} בשימוש · {count} סרטונים',
  },
  ouvrirDossier: 'פתיחת התיקייה',
  conservationTitre: 'שמירה',
  conservationLead: 'סרטונים בארכיון עוברים לאשפה בתום התקופה הזו, ונמחקים 30 יום לאחר מכן.',
  conservationLabel: 'תקופת השמירה של סרטונים בארכיון',
  conservation6Mois: '6 חודשים',
  conservation1An: 'שנה',
  conservation2Ans: 'שנתיים',
  conservationJamais: 'אף פעם',

  // screens/reglages/Reglages.tsx — About
  version: 'גרסה {version}',
  licenceTexte: 'אפליקציה חופשית וחינמית, מפורסמת על ידי Sargo Digital ברישיון Apache 2.0.',
  redemarrerInstaller: 'הפעלה מחדש והתקנה',
  ouvrirPageProjet: 'פתיחת דף הפרויקט',
  rechercherMaj: 'בדיקת עדכונים',
  licencesTitre: 'רישיונות וקוד מקור',
  licencesLead:
    'Sargo Clip מבוסס על תוכנה חופשית, ובהן Electron, FFmpeg (רישיון GPL) ו-ONNX Runtime. קוד המקור של האפליקציה ושל FFmpeg זמין.',
  voirLicences: 'הצגת הרישיונות',
  codeSource: 'קוד מקור',
  confidentialiteTitre: 'פרטיות',
  confidentialiteLead:
    'ללא חשבון וללא נתוני שימוש. הסרטונים, התמלילים וההגדרות שלך נשארים במחשב הזה. האינטרנט משמש רק להורדת מודל התמלול (אם אישרת) ולבדיקת עדכונים (ניתן לכבות).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'לא בוצעה בדיקת עדכונים מאז ההפעלה.',
  majEtatRecherche: 'מחפש גרסה חדשה…',
  majEtatAJour: 'הגרסה האחרונה כבר מותקנת.',
  majEtatDisponible: 'גרסה {version} זמינה, מוריד…',
  majEtatTelechargement: 'מוריד את גרסה {version}: {percent}%',
  majEtatPrete: 'גרסה {version} מוכנה. יש להפעיל מחדש כדי להתקין אותה.',
  majEtatNonPrisEnCharge:
    'עדכונים אוטומטיים זמינים באפליקציה המותקנת. גרסאות חדשות זמינות להורדה מדף הפרויקט.',
} satisfies Catalog['reglages']
