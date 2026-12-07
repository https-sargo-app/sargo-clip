import type { Catalog } from '../../types'

export default {
  titre: 'יצירת חשבון בחינם',
  description:
    'הסרטונים הראשונים שלך כבר הוקלטו. כדי להמשיך להקליט, צריך ליצור חשבון: זה בחינם ולוקח דקה.',
  email: 'כתובת מייל',
  nom: 'שם',
  profil: 'השימוש שלך ב-Sargo Clip',
  profilEntreprise: 'עבור חברה',
  profilPersonnel: 'לשימוש אישי',
  entreprise: 'חברה',
  consentement: 'קבלת עדכונים מ-Sargo Digital במייל',
  confidentialite: 'הסרטונים שלך נשארים במחשב שלך. רק הפרטים האלה נשלחים אל Sargo Digital.',
  recevoirCode: 'קבלת הקוד',
  codeTitre: 'הזנת הקוד',
  codeDescription: 'שלחנו אל {email} קוד בן 6 ספרות. הקוד תקף ל-10 דקות.',
  code: 'קוד',
  activer: 'הפעלת החשבון',
  renvoyer: 'שליחת הקוד מחדש',
  modifier: 'שינוי הכתובת',
  active: 'החשבון הופעל',
  codeEnvoye: 'הקוד נשלח',
  erreurEmail: 'כתובת מייל לא תקינה.',
  erreurNom: 'יש להזין שם.',
  erreurEntreprise: 'יש להזין את שם החברה.',
  erreurPatientez: 'קוד נשלח זה עתה. כדאי להמתין דקה לפני שמבקשים קוד נוסף.',
  erreurTropDeDemandes: 'יותר מדי בקשות. כדאי לנסות שוב מאוחר יותר.',
  erreurCodeFaux: 'קוד שגוי.',
  erreurCodeExpire: 'הקוד הזה כבר לא תקף. צריך לבקש קוד חדש.',
  erreurTropEssais: 'יותר מדי ניסיונות. צריך לבקש קוד חדש.',
  erreurReseau: 'החיבור נכשל. כדאי לבדוק את החיבור לאינטרנט ולנסות שוב.',
  erreurService: 'השירות אינו זמין כרגע. כדאי לנסות שוב מאוחר יותר.',
  // Settings › Privacy, instead of `reglages.confidentialiteLead` when the account is required.
  confidentialiteReglages:
    'ללא נתוני שימוש. הסרטונים, התמלילים וההגדרות שלך נשארים במחשב הזה. האינטרנט משמש רק ליצירת החשבון שלך (מייל, שם, חברה), להורדת מודל התמלול (אם אישרת) ולבדיקת עדכונים (ניתן לכבות).',
} satisfies Catalog['compte']
