import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — جارٍ التسجيل',
  menuNouvelEnregistrement: 'تسجيل جديد',
  menuCapture: 'لقطة شاشة',
  menuBibliotheque: 'المكتبة',
  menuQuitter: 'إنهاء Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'تعذّر التقاط الشاشة.',
  fenetreSansNom: 'نافذة',
  choisirZone: 'اختر المنطقة المراد تسجيلها.',
  aucunEcran: 'لا توجد شاشة لتسجيلها.',
  choisirFenetre: 'اختر النافذة المراد تسجيلها.',
  expediteurInconnu: 'مرسِل غير معروف.',
  operationInconnue: 'عملية غير معروفة.',
  erreurInterne: 'حدث خطأ. أعد المحاولة بعد قليل.',
  formatInconnu: 'تنسيق غير معروف.',

  // main/index.ts — file dialogs
  choisirImageFond: 'اختيار صورة خلفية',
  filtreImages: 'الصور',
  telechargerCapture: 'تنزيل اللقطة',
  nomCaptureDefaut: 'لقطة',
  filtreImagePng: 'صورة PNG',
  importerVideo: 'استيراد فيديو',
  filtreVideos: 'الفيديوهات',
  exporterVideo: 'تصدير الفيديو',
  exporterGif: 'تصدير (صورة متحركة)',
  exporterAudio: 'تصدير (صوت)',
  filtreVideo: 'فيديو',
  filtreImageAnimee: 'صورة متحركة',
  filtreAudio: 'صوت',
  choisirDossierPartage: 'اختيار مجلد مشاركة',
  choisirDossierPartageMessage:
    'اختر مجلدًا متزامنًا (OneDrive أو Google Drive أو Dropbox أو iCloud…).',
  nomSousTitresDefaut: 'ترجمة نصية',
  exporterSousTitres: 'تصدير الترجمة النصية',
  filtreSousTitres: 'ترجمة نصية SubRip',

  // main/sources.ts
  ecranIntegre: 'الشاشة المدمجة',
  ecranNumero: 'الشاشة {n}',
  sourcePleinEcran: 'ملء الشاشة · {name}',
  sourceFenetre: 'نافذة · {name}',

  // main/library.ts
  videoIntrouvable: 'تعذّر العثور على الفيديو.',
  dossierIntrouvable: 'تعذّر العثور على المجلد.',
  titreVide: 'لا يمكن أن يكون العنوان فارغًا.',
  chapitresInvalides: 'فصول غير صالحة.',
  tagsInvalides: 'وسوم غير صالحة.',
  placerDansCorbeille: 'انقل الفيديو إلى سلة المهملات أولًا.',
  copieDe: 'نسخة من {title}',
  nomDossierVide: 'أدخل اسمًا للمجلد.',
  nomDossierTropLong: 'الاسم طويل جدًا (الحد الأقصى للأحرف: {max}).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'لم تعد هذه اللقطة موجودة.',
  identifiantInvalide: 'معرّف غير صالح.',
  texteInvalide: 'نص غير صالح.',

  // main/updates.ts
  majServeurInjoignable: 'تعذّر الوصول إلى خادم التحديثات. تحقق من الاتصال.',
  majEchec: 'تعذّر البحث عن تحديثات.',

  // main/transcription.ts
  transcriptionAnnulee: 'تم إلغاء التفريغ النصي.',
  modeleOccupe: 'انتظر انتهاء التفريغ النصي الجاري قبل حذف النموذج.',
  modeleAbsent: 'نزّل نموذج التفريغ النصي أولًا.',
  transcriptionEchouee: 'تعذّر التفريغ النصي.',
  telechargementModeleImpossible: 'تعذّر التنزيل. تحقق من اتصالك بالإنترنت ثم أعد المحاولة.',

  // main/whisper/model.ts
  modeleErreurHttp: 'تعذّر التنزيل (الخطأ {status}).',
  modeleReponseVide: 'تعذّر التنزيل (استجابة فارغة).',
  modeleFichierInattendu: 'ملف نموذج غير متوقع.',
  modeleInterrompu: 'انقطع التنزيل. أعد المحاولة.',
  modeleAltere: 'ملف النموذج {file} تالف. أعد المحاولة.',

  // main/whisper/engine.ts
  moteurArrete: 'توقف محرك التفريغ النصي.',
  transcriptionEchoueeDetail: 'تعذّر التفريغ النصي: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg غير متاح لهذا النظام.',
  ffmpegEchec: 'فشل ffmpeg (الرمز {code}): {detail}',
  miniatureImpossible: 'تعذّر إنشاء الصورة المصغّرة: {detail}',
  pasDeSon: 'لا يحتوي هذا الفيديو على صوت.',
  extractionSonImpossible: 'تعذّر استخراج الصوت: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'تعذّرت قراءة أبعاد الفيديو.',
  pasDeSousTitres: 'لا يحتوي هذا الفيديو على ترجمة نصية بعد.',
  policeIntrouvable: 'تعذّر العثور على خط الترجمة النصية.',
  sousTitresInvalides: 'ترجمة نصية غير صالحة.',

  // main/montage.ts
  montageInvalide: 'مونتاج غير صالح.',
  garderUnClip: 'احتفظ بمقطع واحد على الأقل.',
  tropDeClips: 'عدد المقاطع كبير جدًا.',
  clipInvalide: 'مقطع غير صالح.',
  choisirAutreVideo: 'اختر فيديو آخر.',
  montageEnCours: 'المونتاج قيد التنفيذ بالفعل.',
  montageVide: 'المونتاج فارغ.',
  clipIntrouvable: 'تعذّر العثور على أحد مقاطع المونتاج.',
  montageEchec: 'تعذّر المونتاج: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'تعذّر تحويل الفيديو.',
  conversionEchoueeDetail: 'تعذّر تحويل الفيديو. {detail}',
  enregistrementInacheve: 'لم ينتهِ التسجيل بشكل صحيح.',
} satisfies Catalog['principal']
