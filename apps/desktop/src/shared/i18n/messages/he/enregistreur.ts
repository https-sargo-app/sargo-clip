import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'ביטול',
  termine: 'סיום',
  fermer: 'סגירה',
  camera: 'מצלמה',
  apercuCamera: 'תצוגה מקדימה של המצלמה',
  niveauMicro: 'עוצמת המיקרופון',
  notesOrateur: 'הערות דובר',
  couleurLibre: 'צבע מותאם אישית',
  aucuneCamera: 'לא זוהתה מצלמה',
  pourcentage: '{value}%',
  secondes: '{seconds} שנ׳',

  // Blur.tsx
  flouTitre: 'אזורים לטשטוש',
  flouChoisirZones: 'בחירת אזורים לטשטוש',
  zoneFloutee: 'אזור מטושטש',
  retirerZoneFloutee: 'הסרת האזור המטושטש {number}',
  flouMaximum: { one: 'עד {count} אזור', two: 'עד {count} אזורים', other: 'עד {count} אזורים' },
  flouConsigne: 'גוררים כדי לבחור את האזורים לטשטוש',
  toutEffacer: 'ניקוי הכול',

  // Bubble.tsx
  bulleTitre: 'בועת המצלמה',
  afficherCamera: 'הצגת המצלמה',
  tailleEtFormeBulle: 'גודל וצורת הבועה',
  tailleBulle: 'גודל הבועה',
  reglagesCamera: 'הגדרות המצלמה',
  fermerPanneauCamera: 'סגירת חלונית המצלמה',
  forme: 'צורה',
  filtre: 'פילטר',
  arrierePlan: 'רקע',
  aucunArrierePlan: 'ללא רקע',
  flouLeger: 'טשטוש קל',
  flouFort: 'טשטוש חזק',
  fondGrisClair: 'רקע אפור בהיר',
  fondGris: 'רקע אפור',
  fondNoir: 'רקע שחור',
  imageArrierePlan: 'תמונת רקע…',
  preparationDetourage: 'מכין את הפרדת הרקע…',
  arrierePlansIndisponibles: 'רקעים אינם זמינים במחשב הזה (נדרשת האצה גרפית).',
  effetMiroir: 'אפקט מראה',

  // CameraStage.tsx
  cameraSeule: 'מצלמה בלבד',
  imageCamera: 'תמונת המצלמה',
  quitterPleinEcran: 'יציאה ממסך מלא',
  pleinEcran: 'מסך מלא',

  // Controls.tsx
  controlesEnregistrement: 'פקדי הקלטה',
  arreterEtTerminer: 'עצירה וסיום',
  reprendre: 'המשך',
  pause: 'השהיה',
  revenirEtRogner: 'חזרה אחורה וקיצוץ',
  dureeEnregistree: 'משך ההקלטה',
  microMuetDetail: 'לא נקלט קול: כדאי לבדוק שהמיקרופון לא מושתק או מנותק.',
  microMuet: 'המיקרופון מושתק?',
  ajouterRepere: 'הוספת סמן',
  ajouterRepereRaccourci: 'הוספת סמן ({keys})',
  repereAjoute: 'סמן {number} נוסף',
  dessinerEcran: 'ציור על המסך',
  recommencer: 'התחלה מחדש',
  annulerEtSupprimer: 'ביטול ומחיקה',

  // Draw.tsx
  dessinEcran: 'ציור על המסך',
  outilsDessin: 'כלי ציור',

  // Notes.tsx
  notes: 'הערות',
  terminer: 'סיום',
  modifier: 'עריכה',
  fermerNotes: 'סגירת ההערות',
  texteNotes: 'טקסט ההערות',
  notesExemple: '# מבוא\nכותבים כאן את ההערות. שורה שמתחילה ב-# הופכת לכותרת.',
  aucuneNote: 'אין הערות. בוחרים "עריכה" כדי לכתוב אותן.',
  pauseDefilement: 'השהיית הגלילה',
  lancerDefilement: 'התחלת הגלילה',
  vitesse: 'מהירות',
  vitesseDefilement: 'מהירות הגלילה',

  // Ready.tsx
  videoPrete: 'הסרטון שלך מוכן',
  enregistreeLocalement: 'נשמר במחשב הזה בפורמט MP4.',
  afficherDansDossier: 'הצגה בתיקייה',
  ouvrirVideo: 'פתיחת הסרטון',
  partager: 'שיתוף',
  refaireEnregistrement: 'הקלטה מחדש',
  finalisation: 'מסיים את הסרטון…',
  conversionLocale: 'המרה ל-MP4 במחשב הזה.',
  conversionVideo: 'המרת הסרטון',

  // RecordZone.tsx
  choisirZone: 'בחירת האזור להקלטה',
  zoneConsigne: 'גוררים כדי לבחור את האזור להקלטה',

  // Studio.tsx
  fondStudio: 'רקע הסטודיו',
  choisirFenetre: 'בחירת החלון להקלטה',
  choisirFenetreNommee: 'בחירת "{name}"',
  enregistrerFenetreNommee: 'הקלטת החלון "{name}"',
  fenetresOuvertes: 'חלונות פתוחים',
  rechercheFenetres: 'מחפש חלונות…',
  fenetreConsigne: 'מעבירים את העכבר מעל חלון ולוחצים כדי להקליט אותו',
  fenetreChoisie: 'החלון שנבחר',

  // Trim.tsx
  secondesRognees: '{seconds} שנ׳ קוצצו',
  retablir: 'שחזור',
  reprendreEnregistrement: 'המשך ההקלטה',
  rognerFin: 'קיצוץ סוף ההקלטה',
  dureeARogner: 'משך לקיצוץ',
  quitter: 'סגירה',
  rognerResume: 'יקוצצו · אפשר לשחזר עד סוף ההקלטה',
  rogner: 'קיצוץ',
} satisfies Catalog['enregistreur']
