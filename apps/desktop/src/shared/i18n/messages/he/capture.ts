import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} צילום', two: '{count} צילומים', other: '{count} צילומים' },
  nbAnnotations: { one: '{count} סימון', two: '{count} סימונים', other: '{count} סימונים' },
  captureSupprimee: 'הצילום הועבר לאשפה',
  aucuneCapture: 'אין צילומי מסך',
  aucuneCaptureTexte: 'מצלמים אזור במסך, מוסיפים סימונים ומשתפים את התמונה בלחיצה אחת.',
  prendreCapture: 'צילום מסך',
  ouRaccourci: 'או {keys}',
  supprimerCapture: 'מחיקת "{title}"',
  supprimerCaptureTitre: 'למחוק את הצילום הזה?',
  supprimerCaptureTexte: 'התמונה תועבר לאשפה של המחשב, יחד עם הסימונים שלה.',
  annuler: 'ביטול',
  supprimer: 'מחיקה',

  // screens/capture/Zone.tsx
  choisirZone: 'בחירת האזור לצילום',
  glisserZone: 'גוררים כדי לבחור אזור',
  toutEcran: 'כל המסך',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'חזרה לצילומים',
  imageCopiee: 'התמונה הועתקה ללוח',
  imageTelechargee: 'התמונה הורדה',
  telechargementEchoue: 'ההורדה נכשלה.',
  echapRevenir: 'Esc לחזרה לעורך',
  quitter: 'יציאה',
  retourBibliotheque: 'חזרה לספרייה',
  enregistrementEnCours: 'שומר…',
  enregistree: 'נשמר',
  afficherDossier: 'הצגה בתיקייה',
  telechargerPng: 'הורדה כ-PNG',
  copierImage: 'העתקת התמונה',
  outilsAnnotation: 'כלי סימון',
  couleur: 'צבע {name}',
  annotations: 'סימונים',
  aucuneAnnotation: 'בוחרים כלי בסרגל הכלים ומציירים על התמונה. הטשטוש מסתיר מידע רגיש.',
  supprimerAnnotation: 'מחיקת הסימון "{title}"',
  transformerVideo: 'הפיכה לסרטון',
  transformerVideoTexte:
    'מסבירים את הצילום בקול: Sargo Clip מציג את התמונה במסך מלא ופותח את ההקלטה.',
  commenterVideo: 'הסבר בסרטון',
  nouvelleCapture: 'צילום חדש',
  texteAnnotation: 'טקסט הסימון',
  votreTexte: 'הטקסט שלך',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'לא ניתן לקרוא',
  canevasIndisponible: 'משטח הציור לא זמין',
  exportImpossible: 'לא ניתן לייצא',
  bandeauInvitation: 'להורדה בחינם: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'לא ניתן היה להתחיל את ההקלטה.',
  enregistrementInterrompu: 'ההקלטה נקטעה.',
} satisfies Catalog['capture']
