import type { Catalog } from '../../types'

export default {
  // shared/blur.ts
  flouAucune: 'هیچ',
  flouZones: { one: '{count} ناحیه', other: '{count} ناحیه' },

  // shared/share.ts
  nomVideoDefaut: 'ویدیو',
  fichierExtrait: 'بخش',
  fichierCarre: 'مربع',
  fichierSousTitres: 'زیرنویس',
  tailleGo: '{size} گیگابایت',
  tailleMo: '{size} مگابایت',

  // shared/settings.ts
  tailleKo: '{size} کیلوبایت',

  // shared/capture.ts
  outilSelection: 'انتخاب',
  outilFleche: 'پیکان',
  outilCadre: 'قاب',
  outilTexte: 'متن',
  outilNumero: 'شماره',
  outilFlou: 'محو',
  outilSurligner: 'برجسته‌سازی',
  couleurCaptureRouge: 'قرمز',
  couleurCaptureBleu: 'آبی',
  couleurCaptureJaune: 'زرد',
  couleurCaptureNoir: 'مشکی',
  annotationFleche: 'پیکان',
  annotationCadre: 'قاب',
  annotationRectangle: 'مستطیل',
  annotationSurlignage: 'برجسته‌سازی',
  annotationSurligneur: 'ماژیک',
  annotationZoneMasquee: 'ناحیهٔ پنهان',
  annotationFlouDetail: 'محو · در تصویر صادرشده خوانا نیست',
  annotationTexteVide: 'متن خالی',
  annotationTexte: 'متن',
  annotationNumeroTitre: 'شمارهٔ {n}',
  annotationNumero: 'شماره',
  titreCapture: 'عکس صفحه، {date} ساعت {time}',

  // shared/drawing.ts
  dessinStylo: 'قلم',
  dessinFleche: 'پیکان',
  dessinGomme: 'پاک‌کن',

  // shared/drawing.ts, backdrop.ts, bubble.ts
  couleurRouge: 'قرمز',
  couleurNoir: 'مشکی',
  couleurBlanc: 'سفید',
  couleurGris: 'خاکستری',
  couleurGrisClair: 'خاکستری روشن',

  // shared/backdrop.ts
  fondCraie: 'گچ',
  fondPapier: 'کاغذ',
  fondArdoise: 'سنگ لوح',
  fondBraise: 'اخگر',
  fondTrame: 'بافت',
  fondCiel: 'آسمان',
  fondAcier: 'فولاد',
  fondPeche: 'هلو',
  fondNuit: 'شب',

  // shared/bubble.ts
  formeRond: 'گرد',
  formeCarre: 'مربع',
  formePaysage: 'افقی',
  formePortrait: 'عمودی',
  filtreAucun: 'هیچ',
  filtreLumineux: 'روشن',
  filtreChaud: 'گرم',
  filtreFroid: 'سرد',
  filtreNoirEtBlanc: 'سیاه‌وسفید',

  // shared/titles.ts
  titreEnregistrement: 'ضبط، {date} ساعت {time}',

  // shared/brand.ts
  mentionCredit: 'ساخته‌شده توسط Sargo Digital',
  mentionAppel: 'نسخهٔ خودتان را رایگان بارگیری کنید',

  // shared/chapters.ts
  repere: 'نشانگر {n}',
  chapitreSansTitre: 'بدون عنوان',
  chapitreIntroduction: 'مقدمه',

  // shared/zoom.ts
  niveauZoom: '×{scale}',

  // shared/transcript.ts
  langueFr: 'فرانسوی',
  langueEn: 'انگلیسی',
  langueEs: 'اسپانیایی',
  langueDe: 'آلمانی',
  langueIt: 'ایتالیایی',
  languePt: 'پرتغالی',
  langueNl: 'هلندی',
  langueAr: 'عربی',
} satisfies Catalog['commun']
