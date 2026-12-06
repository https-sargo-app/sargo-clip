import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'بلا',
  flouZones: {
    zero: '{count} منطقة',
    one: '{count} منطقة',
    two: '{count} منطقة',
    few: '{count} مناطق',
    many: '{count} منطقة',
    other: '{count} منطقة',
  },

  // shared/share.ts
  nomVideoDefaut: 'فيديو',
  fichierExtrait: 'مقطع',
  fichierCarre: 'مربع',
  fichierSousTitres: 'ترجمة نصية',
  tailleGo: '{size} غ.ب',
  tailleMo: '{size} م.ب',

  // shared/settings.ts
  tailleKo: '{size} ك.ب',

  // shared/capture.ts
  outilSelection: 'تحديد',
  outilFleche: 'سهم',
  outilCadre: 'إطار',
  outilTexte: 'نص',
  outilNumero: 'رقم',
  outilFlou: 'تمويه',
  outilSurligner: 'تمييز',
  couleurCaptureRouge: 'أحمر',
  couleurCaptureBleu: 'أزرق',
  couleurCaptureJaune: 'أصفر',
  couleurCaptureNoir: 'أسود',
  annotationFleche: 'سهم',
  annotationCadre: 'إطار',
  annotationRectangle: 'مستطيل',
  annotationSurlignage: 'تمييز',
  annotationSurligneur: 'قلم تمييز',
  annotationZoneMasquee: 'منطقة مخفية',
  annotationFlouDetail: 'تمويه · غير مقروء في الصورة المُصدَّرة',
  annotationTexteVide: 'نص فارغ',
  annotationTexte: 'نص',
  annotationNumeroTitre: 'رقم {n}',
  annotationNumero: 'رقم',
  titreCapture: 'لقطة بتاريخ {date} الساعة {time}',

  // shared/drawing.ts
  dessinStylo: 'قلم',
  dessinFleche: 'سهم',
  dessinGomme: 'ممحاة',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'أحمر',
  couleurNoir: 'أسود',
  couleurBlanc: 'أبيض',
  couleurGris: 'رمادي',
  couleurGrisClair: 'رمادي فاتح',

  // shared/backdrop.ts
  fondCraie: 'طباشير',
  fondPapier: 'ورق',
  fondArdoise: 'إردواز',
  fondBraise: 'جمر',
  fondTrame: 'نسيج',
  fondCiel: 'سماء',
  fondAcier: 'فولاذ',
  fondPeche: 'خوخ',
  fondNuit: 'ليل',

  // shared/bubble.ts
  formeRond: 'دائري',
  formeCarre: 'مربع',
  formePaysage: 'أفقي',
  formePortrait: 'عمودي',
  filtreAucun: 'بلا',
  filtreLumineux: 'ساطع',
  filtreChaud: 'دافئ',
  filtreFroid: 'بارد',
  filtreNoirEtBlanc: 'أبيض وأسود',

  // shared/titles.ts
  titreEnregistrement: 'تسجيل بتاريخ {date} الساعة {time}',

  // shared/brand.ts
  mentionCredit: 'من إنشاء Sargo Digital',
  mentionAppel: 'احصل على نسختك مجانًا',

  // shared/chapters.ts
  repere: 'العلامة {n}',
  chapitreSansTitre: 'بلا عنوان',
  chapitreIntroduction: 'مقدمة',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'الفرنسية',
  langueEn: 'الإنجليزية',
  langueEs: 'الإسبانية',
  langueDe: 'الألمانية',
  langueIt: 'الإيطالية',
  languePt: 'البرتغالية',
  langueNl: 'الهولندية',
  langueAr: 'العربية',
} satisfies Catalog['commun']
