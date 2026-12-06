import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'ללא',
  flouZones: { one: '{count} אזור', two: '{count} אזורים', other: '{count} אזורים' },

  // shared/share.ts
  nomVideoDefaut: 'סרטון',
  fichierExtrait: 'קטע',
  fichierCarre: 'ריבוע',
  fichierSousTitres: 'כתוביות',
  tailleGo: '{size} ג״ב',
  tailleMo: '{size} מ״ב',

  // shared/settings.ts
  tailleKo: '{size} ק״ב',

  // shared/capture.ts
  outilSelection: 'בחירה',
  outilFleche: 'חץ',
  outilCadre: 'מסגרת',
  outilTexte: 'טקסט',
  outilNumero: 'מספר',
  outilFlou: 'טשטוש',
  outilSurligner: 'הדגשה',
  couleurCaptureRouge: 'אדום',
  couleurCaptureBleu: 'כחול',
  couleurCaptureJaune: 'צהוב',
  couleurCaptureNoir: 'שחור',
  annotationFleche: 'חץ',
  annotationCadre: 'מסגרת',
  annotationRectangle: 'מלבן',
  annotationSurlignage: 'הדגשה',
  annotationSurligneur: 'מדגש',
  annotationZoneMasquee: 'אזור מוסתר',
  annotationFlouDetail: 'טשטוש · לא קריא בתמונה המיוצאת',
  annotationTexteVide: 'טקסט ריק',
  annotationTexte: 'טקסט',
  annotationNumeroTitre: 'מספר {n}',
  annotationNumero: 'מספר',
  titreCapture: 'צילום מ-{date} בשעה {time}',

  // shared/drawing.ts
  dessinStylo: 'עט',
  dessinFleche: 'חץ',
  dessinGomme: 'מחק',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'אדום',
  couleurNoir: 'שחור',
  couleurBlanc: 'לבן',
  couleurGris: 'אפור',
  couleurGrisClair: 'אפור בהיר',

  // shared/backdrop.ts
  fondCraie: 'גיר',
  fondPapier: 'נייר',
  fondArdoise: 'צפחה',
  fondBraise: 'גחלים',
  fondTrame: 'אריג',
  fondCiel: 'שמיים',
  fondAcier: 'פלדה',
  fondPeche: 'אפרסק',
  fondNuit: 'לילה',

  // shared/bubble.ts
  formeRond: 'עגול',
  formeCarre: 'ריבוע',
  formePaysage: 'לרוחב',
  formePortrait: 'לאורך',
  filtreAucun: 'ללא',
  filtreLumineux: 'בהיר',
  filtreChaud: 'חם',
  filtreFroid: 'קר',
  filtreNoirEtBlanc: 'שחור-לבן',

  // shared/titles.ts
  titreEnregistrement: 'הקלטה מ-{date} בשעה {time}',

  // shared/brand.ts
  mentionCredit: 'נוצר על ידי Sargo Digital',
  mentionAppel: 'להורדה בחינם',

  // shared/chapters.ts
  repere: 'סמן {n}',
  chapitreSansTitre: 'ללא כותרת',
  chapitreIntroduction: 'מבוא',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'צרפתית',
  langueEn: 'אנגלית',
  langueEs: 'ספרדית',
  langueDe: 'גרמנית',
  langueIt: 'איטלקית',
  languePt: 'פורטוגזית',
  langueNl: 'הולנדית',
  langueAr: 'ערבית',
} satisfies Catalog['commun']
