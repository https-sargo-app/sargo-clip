import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} عکس صفحه', other: '{count} عکس صفحه' },
  nbAnnotations: { one: '{count} حاشیه‌نویسی', other: '{count} حاشیه‌نویسی' },
  captureSupprimee: 'عکس صفحه به سطل زباله رفت',
  aucuneCapture: 'هیچ عکس صفحه‌ای نیست',
  aucuneCaptureTexte:
    'از بخشی از صفحه عکس بگیرید، روی آن حاشیه‌نویسی کنید و تصویر را با یک کلیک به اشتراک بگذارید.',
  prendreCapture: 'گرفتن عکس صفحه',
  ouRaccourci: 'یا {keys}',
  supprimerCapture: 'حذف «{title}»',
  supprimerCaptureTitre: 'این عکس صفحه حذف شود؟',
  supprimerCaptureTexte: 'تصویر همراه با حاشیه‌نویسی‌هایش به سطل زبالهٔ رایانه منتقل می‌شود.',
  annuler: 'لغو',
  supprimer: 'حذف',

  // screens/capture/Zone.tsx
  choisirZone: 'انتخاب ناحیهٔ عکس‌برداری',
  glisserZone: 'برای انتخاب ناحیه بکشید',
  toutEcran: 'کل صفحه',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'بازگشت به عکس‌های صفحه',
  imageCopiee: 'تصویر در بریده‌دان کپی شد',
  imageTelechargee: 'تصویر بارگیری شد',
  telechargementEchoue: 'بارگیری ناموفق بود.',
  echapRevenir: 'برای بازگشت به ویرایشگر Esc را بزنید',
  quitter: 'خروج',
  retourBibliotheque: 'بازگشت به کتابخانه',
  enregistrementEnCours: 'در حال ذخیره…',
  enregistree: 'ذخیره شد',
  afficherDossier: 'نمایش در پوشه',
  telechargerPng: 'بارگیری PNG',
  copierImage: 'کپی تصویر',
  outilsAnnotation: 'ابزارهای حاشیه‌نویسی',
  couleur: 'رنگ {name}',
  annotations: 'حاشیه‌نویسی‌ها',
  aucuneAnnotation:
    'ابزاری را از نوار ابزار انتخاب کنید و روی تصویر بکشید. محو کردن اطلاعات حساس را پنهان می‌کند.',
  supprimerAnnotation: 'حذف حاشیه‌نویسی «{title}»',
  transformerVideo: 'تبدیل به ویدیو',
  transformerVideoTexte:
    'این عکس صفحه را با صدای بلند توضیح دهید: Sargo Clip تصویر را تمام‌صفحه نشان می‌دهد و ضبط را باز می‌کند.',
  commenterVideo: 'توضیح با ویدیو',
  nouvelleCapture: 'عکس صفحهٔ جدید',
  texteAnnotation: 'متن حاشیه‌نویسی',
  votreTexte: 'متن شما',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'خواندن ممکن نیست',
  canevasIndisponible: 'بوم در دسترس نیست',
  exportImpossible: 'صدور ممکن نیست',
  bandeauInvitation: 'نسخهٔ خودتان را رایگان بارگیری کنید: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'ضبط شروع نشد.',
  enregistrementInterrompu: 'ضبط قطع شد.',
} satisfies Catalog['capture']
