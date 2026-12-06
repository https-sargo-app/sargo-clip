import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — در حال ضبط',
  menuNouvelEnregistrement: 'ضبط جدید',
  menuCapture: 'عکس صفحه',
  menuBibliotheque: 'کتابخانه',
  menuQuitter: 'خروج از Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'گرفتن عکس از صفحه ممکن نیست.',
  fenetreSansNom: 'پنجره',
  choisirZone: 'ناحیهٔ ضبط را انتخاب کنید.',
  aucunEcran: 'صفحه‌ای برای ضبط نیست.',
  choisirFenetre: 'پنجرهٔ ضبط را انتخاب کنید.',
  expediteurInconnu: 'فرستندهٔ ناشناخته.',
  operationInconnue: 'عملیات ناشناخته.',
  erreurInterne: 'خطایی رخ داد. لحظاتی بعد دوباره امتحان کنید.',
  formatInconnu: 'قالب ناشناخته.',

  // main/index.ts — file dialogs
  choisirImageFond: 'انتخاب تصویر پس‌زمینه',
  filtreImages: 'تصاویر',
  telechargerCapture: 'بارگیری عکس صفحه',
  nomCaptureDefaut: 'عکس صفحه',
  filtreImagePng: 'تصویر PNG',
  importerVideo: 'وارد کردن ویدیو',
  filtreVideos: 'ویدیوها',
  exporterVideo: 'صدور ویدیو',
  exporterGif: 'صدور (تصویر متحرک)',
  exporterAudio: 'صدور (صدا)',
  filtreVideo: 'ویدیو',
  filtreImageAnimee: 'تصویر متحرک',
  filtreAudio: 'صدا',
  choisirDossierPartage: 'انتخاب پوشهٔ اشتراک‌گذاری',
  choisirDossierPartageMessage:
    'یک پوشهٔ همگام‌شده انتخاب کنید (OneDrive، Google Drive، Dropbox، iCloud…).',
  nomSousTitresDefaut: 'زیرنویس',
  exporterSousTitres: 'صدور زیرنویس',
  filtreSousTitres: 'زیرنویس SubRip',

  // main/sources.ts
  ecranIntegre: 'صفحه‌نمایش داخلی',
  ecranNumero: 'صفحهٔ {n}',
  sourcePleinEcran: 'تمام‌صفحه · {name}',
  sourceFenetre: 'پنجره · {name}',

  // main/library.ts
  videoIntrouvable: 'ویدیو پیدا نشد.',
  dossierIntrouvable: 'پوشه پیدا نشد.',
  titreVide: 'عنوان نمی‌تواند خالی باشد.',
  chapitresInvalides: 'فصل‌ها نامعتبرند.',
  tagsInvalides: 'برچسب‌ها نامعتبرند.',
  placerDansCorbeille: 'ابتدا ویدیو را به سطل زباله منتقل کنید.',
  copieDe: 'رونوشت {title}',
  nomDossierVide: 'برای پوشه نامی وارد کنید.',
  nomDossierTropLong: 'نام بیش از حد طولانی است (حداکثر {max} نویسه).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'این عکس صفحه دیگر وجود ندارد.',
  identifiantInvalide: 'شناسهٔ نامعتبر.',
  texteInvalide: 'متن نامعتبر.',

  // main/updates.ts
  majServeurInjoignable: 'دسترسی به سرور به‌روزرسانی ممکن نیست. اتصال را بررسی کنید.',
  majEchec: 'جستجوی به‌روزرسانی ناموفق بود.',

  // main/transcription.ts
  transcriptionAnnulee: 'رونویسی لغو شد.',
  modeleOccupe: 'پیش از حذف مدل، منتظر پایان رونویسی جاری بمانید.',
  modeleAbsent: 'ابتدا مدل رونویسی را بارگیری کنید.',
  transcriptionEchouee: 'رونویسی ناموفق بود.',
  telechargementModeleImpossible: 'بارگیری ممکن نیست. اتصال اینترنت را بررسی و دوباره امتحان کنید.',

  // main/whisper/model.ts
  modeleErreurHttp: 'بارگیری ممکن نیست (خطای {status}).',
  modeleReponseVide: 'بارگیری ممکن نیست (پاسخ خالی).',
  modeleFichierInattendu: 'فایل مدل غیرمنتظره است.',
  modeleInterrompu: 'بارگیری قطع شد. دوباره امتحان کنید.',
  modeleAltere: 'فایل {file} مدل خراب است. دوباره امتحان کنید.',

  // main/whisper/engine.ts
  moteurArrete: 'موتور رونویسی متوقف شد.',
  transcriptionEchoueeDetail: 'رونویسی ناموفق بود: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg برای این سکو در دسترس نیست.',
  ffmpegEchec: 'ffmpeg ناموفق بود (کد {code}): {detail}',
  miniatureImpossible: 'ساخت تصویر بندانگشتی ممکن نیست: {detail}',
  pasDeSon: 'این ویدیو صدا ندارد.',
  extractionSonImpossible: 'استخراج صدا ممکن نیست: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'ابعاد ویدیو خوانا نیست.',
  pasDeSousTitres: 'این ویدیو هنوز زیرنویس ندارد.',
  policeIntrouvable: 'قلم زیرنویس پیدا نشد.',
  sousTitresInvalides: 'زیرنویس نامعتبر.',

  // main/montage.ts
  montageInvalide: 'تدوین نامعتبر.',
  garderUnClip: 'دست‌کم یک کلیپ نگه دارید.',
  tropDeClips: 'تعداد کلیپ‌ها بیش از حد است.',
  clipInvalide: 'کلیپ نامعتبر.',
  choisirAutreVideo: 'ویدیوی دیگری انتخاب کنید.',
  montageEnCours: 'تدوین از قبل در جریان است.',
  montageVide: 'تدوین خالی است.',
  clipIntrouvable: 'یکی از کلیپ‌های تدوین پیدا نشد.',
  montageEchec: 'تدوین ناموفق بود: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'تبدیل ویدیو ناموفق بود.',
  conversionEchoueeDetail: 'تبدیل ویدیو ناموفق بود. {detail}',
  enregistrementInacheve: 'ضبط به‌درستی تمام نشد.',
} satisfies Catalog['principal']
