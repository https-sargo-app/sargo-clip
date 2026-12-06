import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'لغو',
  termine: 'تمام',
  fermer: 'بستن',
  camera: 'دوربین',
  apercuCamera: 'پیش‌نمایش دوربین',
  niveauMicro: 'سطح صدای میکروفون',
  notesOrateur: 'یادداشت‌های سخنران',
  couleurLibre: 'رنگ دلخواه',
  aucuneCamera: 'هیچ دوربینی پیدا نشد',
  pourcentage: '{value}٪',
  secondes: '{seconds} ثانیه',

  // Blur.tsx
  flouTitre: 'ناحیه‌های محو',
  flouChoisirZones: 'انتخاب ناحیه‌های محو',
  zoneFloutee: 'ناحیهٔ محوشده',
  retirerZoneFloutee: 'برداشتن ناحیهٔ محوشدهٔ {number}',
  flouMaximum: { one: 'حداکثر {count} ناحیه', other: 'حداکثر {count} ناحیه' },
  flouConsigne: 'برای انتخاب ناحیه‌های محو بکشید',
  toutEffacer: 'پاک کردن همه',

  // Bubble.tsx
  bulleTitre: 'حباب دوربین',
  afficherCamera: 'نمایش دوربین',
  tailleEtFormeBulle: 'اندازه و شکل حباب',
  tailleBulle: 'اندازهٔ حباب',
  reglagesCamera: 'تنظیمات دوربین',
  fermerPanneauCamera: 'بستن پنل دوربین',
  forme: 'شکل',
  filtre: 'فیلتر',
  arrierePlan: 'پس‌زمینه',
  aucunArrierePlan: 'بدون پس‌زمینه',
  flouLeger: 'محو ملایم',
  flouFort: 'محو شدید',
  fondGrisClair: 'پس‌زمینهٔ خاکستری روشن',
  fondGris: 'پس‌زمینهٔ خاکستری',
  fondNoir: 'پس‌زمینهٔ مشکی',
  imageArrierePlan: 'تصویر پس‌زمینه…',
  preparationDetourage: 'در حال آماده‌سازی جداسازی پس‌زمینه…',
  arrierePlansIndisponibles: 'پس‌زمینه‌ها در این رایانه در دسترس نیستند (شتاب گرافیکی لازم است).',
  effetMiroir: 'جلوهٔ آینه',

  // CameraStage.tsx
  cameraSeule: 'فقط دوربین',
  imageCamera: 'تصویر دوربین',
  quitterPleinEcran: 'خروج از تمام‌صفحه',
  pleinEcran: 'تمام‌صفحه',

  // Controls.tsx
  controlesEnregistrement: 'کنترل‌های ضبط',
  arreterEtTerminer: 'توقف و پایان',
  reprendre: 'ادامه',
  pause: 'مکث',
  revenirEtRogner: 'برگشت و کوتاه کردن',
  dureeEnregistree: 'مدت ضبط‌شده',
  microMuetDetail: 'صدایی دریافت نمی‌شود: بررسی کنید میکروفون بی‌صدا یا جدا نشده باشد.',
  microMuet: 'میکروفون بی‌صداست؟',
  ajouterRepere: 'افزودن نشانگر',
  ajouterRepereRaccourci: 'افزودن نشانگر ({keys})',
  repereAjoute: 'نشانگر {number} افزوده شد',
  dessinerEcran: 'کشیدن روی صفحه',
  recommencer: 'شروع دوباره',
  annulerEtSupprimer: 'لغو و حذف',

  // Draw.tsx
  dessinEcran: 'نقاشی روی صفحه',
  outilsDessin: 'ابزارهای نقاشی',

  // Notes.tsx
  notes: 'یادداشت‌ها',
  terminer: 'تمام',
  modifier: 'ویرایش',
  fermerNotes: 'بستن یادداشت‌ها',
  texteNotes: 'متن یادداشت‌ها',
  notesExemple: '# مقدمه\nیادداشت‌هایتان را اینجا بنویسید. سطری که با # شروع شود عنوان می‌شود.',
  aucuneNote: 'یادداشتی نیست. برای نوشتن، «ویرایش» را انتخاب کنید.',
  pauseDefilement: 'مکث پیمایش',
  lancerDefilement: 'شروع پیمایش',
  vitesse: 'سرعت',
  vitesseDefilement: 'سرعت پیمایش',

  // Ready.tsx
  videoPrete: 'ویدیوی شما آماده است',
  enregistreeLocalement: 'با قالب MP4 روی این رایانه ذخیره شد.',
  afficherDansDossier: 'نمایش در پوشه',
  ouvrirVideo: 'باز کردن ویدیو',
  partager: 'اشتراک‌گذاری',
  refaireEnregistrement: 'ضبط دوباره',
  finalisation: 'در حال نهایی کردن ویدیو…',
  conversionLocale: 'تبدیل به MP4 روی این رایانه.',
  conversionVideo: 'تبدیل ویدیو',

  // RecordZone.tsx
  choisirZone: 'انتخاب ناحیهٔ ضبط',
  zoneConsigne: 'برای انتخاب ناحیهٔ ضبط بکشید',

  // Studio.tsx
  fondStudio: 'پس‌زمینهٔ استودیو',
  choisirFenetre: 'انتخاب پنجرهٔ ضبط',
  choisirFenetreNommee: 'انتخاب «{name}»',
  enregistrerFenetreNommee: 'ضبط پنجرهٔ «{name}»',
  fenetresOuvertes: 'پنجره‌های باز',
  rechercheFenetres: 'در حال جستجوی پنجره‌ها…',
  fenetreConsigne: 'نشانگر را روی پنجره‌ای ببرید و برای ضبط آن کلیک کنید',
  fenetreChoisie: 'پنجرهٔ انتخاب‌شده',

  // Trim.tsx
  secondesRognees: '{seconds} ثانیه کوتاه شد',
  retablir: 'بازیابی',
  reprendreEnregistrement: 'ادامهٔ ضبط',
  rognerFin: 'کوتاه کردن پایان ضبط',
  dureeARogner: 'مدت کوتاه‌سازی',
  quitter: 'بستن',
  rognerResume: 'کوتاه می‌شود · تا پایان ضبط قابل بازیابی است',
  rogner: 'کوتاه کردن',
} satisfies Catalog['enregistreur']
