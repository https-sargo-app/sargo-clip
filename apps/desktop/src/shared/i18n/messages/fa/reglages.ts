import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'تنظیمات',
  ongletGeneral: 'عمومی',
  ongletEnregistrement: 'ضبط',
  ongletSousTitres: 'زیرنویس',
  ongletDonnees: 'داده‌ها',
  ongletAPropos: 'درباره',
  enregistrer: 'ذخیره',
  annuler: 'لغو',
  supprimer: 'حذف',
  modificationsEnregistrees: 'تغییرات ذخیره شد',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'زبان',
  langueOrdinateur: 'زبان رایانه',
  langueRedemarrage: 'زبان جدید پس از راه‌اندازی مجدد Sargo Clip اعمال می‌شود.',
  redemarrerMaintenant: 'راه‌اندازی مجدد اکنون',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'پوشهٔ اشتراک‌گذاری',
  partageLead:
    'پوشهٔ همگام‌شده‌ای (OneDrive، Google Drive، Dropbox، iCloud…) که «فرستادن به پوشهٔ اشتراک‌گذاری من» ویدیوهایتان را در آن کپی می‌کند.',
  aucunDossier: 'پوشه‌ای انتخاب نشده است.',
  changerDossier: 'تغییر پوشه…',
  choisirDossier: 'انتخاب پوشه…',
  retirer: 'برداشتن',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'به‌روزرسانی‌ها',
  majLead: 'نسخه‌های جدید در صفحهٔ GitHub پروژه منتشر می‌شوند.',
  majAuDemarrage: 'بررسی هنگام راه‌اندازی',
  majAuDemarrageAide: 'فقط شمارهٔ آخرین نسخه درخواست می‌شود؛ هیچ داده‌ای فرستاده نمی‌شود.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'ضبط',
  recLead: 'تنظیماتی که روی هر ضبط جدید اعمال می‌شوند.',
  qualiteVideo: 'کیفیت ویدیو',
  qualiteAuto: 'خودکار',
  qualiteAide: 'خودکار: وضوح صفحه، تا 1440p. کیفیت 4K فایل‌های حجیم‌تری می‌سازد.',
  compteARebours: 'شمارش معکوس',
  compteAReboursAide: 'سه ثانیه پیش از شروع',
  inverserCamera: 'وارونه کردن دوربین',
  inverserCameraAide: 'جلوهٔ آینه روی حباب',
  sonOrdinateur: 'صدای رایانه',
  sonOrdinateurAide: 'همراه با میکروفون ضبط می‌شود (ویدیو، موسیقی، اعلان‌ها)',
  surlignerClics: 'برجسته‌سازی کلیک‌ها',
  surlignerClicsAideMac: 'در حالت صفحه یا ناحیه. macOS مجوز «نظارت بر ورودی» را درخواست می‌کند.',
  surlignerClicsAide: 'در حالت صفحه یا ناحیه: یک دایرهٔ قرمز با هر کلیک',
  zoomClics: 'زوم روی کلیک‌ها',
  zoomClicsAide: 'در حالت صفحه یا ناحیه: هنگام تدوین زوم‌هایی به شما پیشنهاد می‌شود',
  masquerIcones: 'پنهان کردن نمادهای میز کار',
  masquerIconesAide: 'هنگام ضبط؛ پس از توقف برمی‌گردند',
  raccourcisTitre: 'میان‌برهای صفحه‌کلید',
  raccourciDemarrer: 'شروع / توقف',
  raccourciRepere: 'افزودن نشانگر (هنگام ضبط)',
  raccourciCapture: 'عکس صفحه',
  raccourciRechercher: 'جستجو',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'زیرنویس',
  sousTitresLead: 'رونویسی روی همین رایانه، بدون فرستادن صدا.',
  genererAuto: 'ساخت خودکار',
  genererAutoAide: 'بلافاصله پس از پایان ضبط، پس از نصب مدل',
  langueParlee: 'زبان گفتار',
  detecter: 'تشخیص',
  langueFr: 'فرانسوی',
  langueEn: 'انگلیسی',
  langueEs: 'اسپانیایی',
  langueDe: 'آلمانی',
  langueIt: 'ایتالیایی',
  languePt: 'پرتغالی',
  langueNl: 'هلندی',
  langueAr: 'عربی',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'مدل رونویسی حذف شد',
  modeleTitre: 'مدل رونویسی',
  modeleLead: 'Whisper، یک بار بارگیری و سپس بدون اینترنت استفاده می‌شود.',
  modeleTelechargement: 'بارگیری: {received} از {total}',
  modeleProgression: 'بارگیری مدل',
  annulerTelechargement: 'لغو بارگیری',
  modeleInstalle: 'نصب‌شده · {size}',
  supprimerModele: 'حذف مدل…',
  modeleNonInstalle: 'نصب‌نشده · {size} برای بارگیری',
  telechargerModele: 'بارگیری مدل',
  supprimerModeleTitre: 'مدل رونویسی حذف شود؟',
  supprimerModeleTexte:
    'زیرنویس‌های ساخته‌شده حفظ می‌شوند. برای رونویسی ویدیوهای جدید باید مدل ({size}) را دوباره بارگیری کنید.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'فضای ذخیره‌سازی',
  stockageLead: 'ویدیوهای شما روی همین رایانه می‌مانند.',
  stockageUtilise: {
    one: '{size} استفاده‌شده · {count} ویدیو',
    other: '{size} استفاده‌شده · {count} ویدیو',
  },
  ouvrirDossier: 'باز کردن پوشه',
  conservationTitre: 'نگهداری',
  conservationLead:
    'ویدیوهای بایگانی‌شده پس از این مدت به سطل زباله می‌روند و ۳۰ روز بعد پاک می‌شوند.',
  conservationLabel: 'مدت نگهداری ویدیوهای بایگانی‌شده',
  conservation6Mois: '۶ ماه',
  conservation1An: '۱ سال',
  conservation2Ans: '۲ سال',
  conservationJamais: 'هرگز',

  // screens/reglages/Reglages.tsx — About
  version: 'نسخهٔ {version}',
  licenceTexte: 'برنامه‌ای آزاد و رایگان، منتشرشده توسط Sargo Digital با پروانهٔ Apache 2.0.',
  redemarrerInstaller: 'راه‌اندازی مجدد و نصب',
  ouvrirPageProjet: 'باز کردن صفحهٔ پروژه',
  rechercherMaj: 'بررسی به‌روزرسانی',
  licencesTitre: 'پروانه‌ها و کد منبع',
  licencesLead:
    'Sargo Clip بر نرم‌افزارهای آزاد تکیه دارد، از جمله Electron، FFmpeg (پروانهٔ GPL) و ONNX Runtime. کد منبع برنامه و FFmpeg در دسترس است.',
  voirLicences: 'دیدن پروانه‌ها',
  codeSource: 'کد منبع',
  confidentialiteTitre: 'حریم خصوصی',
  confidentialiteLead:
    'بدون حساب کاربری و بدون آمار استفاده. ویدیوها، رونویسی‌ها و تنظیمات شما روی همین رایانه می‌مانند. اینترنت فقط برای بارگیری مدل رونویسی (اگر بپذیرید) و بررسی به‌روزرسانی‌ها (قابل غیرفعال کردن) استفاده می‌شود.',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'از زمان راه‌اندازی به‌روزرسانی بررسی نشده است.',
  majEtatRecherche: 'در حال جستجوی نسخهٔ جدید…',
  majEtatAJour: 'آخرین نسخه را دارید.',
  majEtatDisponible: 'نسخهٔ {version} موجود است، در حال بارگیری…',
  majEtatTelechargement: 'در حال بارگیری نسخهٔ {version}: {percent}٪',
  majEtatPrete: 'نسخهٔ {version} آماده است. برای نصب، برنامه را دوباره راه‌اندازی کنید.',
  majEtatNonPrisEnCharge:
    'به‌روزرسانی خودکار در برنامهٔ نصب‌شده در دسترس است. نسخه‌های جدید را می‌توانید از صفحهٔ پروژه بارگیری کنید.',
} satisfies Catalog['reglages']
