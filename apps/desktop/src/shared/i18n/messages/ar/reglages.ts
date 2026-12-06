import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'الإعدادات',
  ongletGeneral: 'عام',
  ongletEnregistrement: 'التسجيل',
  ongletSousTitres: 'الترجمة النصية',
  ongletDonnees: 'البيانات',
  ongletAPropos: 'حول',
  enregistrer: 'حفظ',
  annuler: 'إلغاء',
  supprimer: 'حذف',
  modificationsEnregistrees: 'تم حفظ التغييرات',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'اللغة',
  langueOrdinateur: 'لغة الكمبيوتر',
  langueRedemarrage: 'تُطبَّق اللغة الجديدة عند إعادة تشغيل Sargo Clip.',
  redemarrerMaintenant: 'إعادة التشغيل الآن',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'مجلد المشاركة',
  partageLead:
    'مجلد متزامن (OneDrive أو Google Drive أو Dropbox أو iCloud…) ينسخ إليه الأمر «إرسال إلى مجلد المشاركة» فيديوهاتك.',
  aucunDossier: 'لم يتم اختيار أي مجلد.',
  changerDossier: 'تغيير المجلد…',
  choisirDossier: 'اختيار مجلد…',
  retirer: 'إزالة',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'التحديثات',
  majLead: 'تُنشر الإصدارات الجديدة على صفحة المشروع في GitHub.',
  majAuDemarrage: 'البحث عند بدء التشغيل',
  majAuDemarrageAide: 'يُطلب رقم أحدث إصدار فقط، ولا تُرسَل أي بيانات.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'التسجيل',
  recLead: 'إعدادات تُطبَّق على كل تسجيل جديد.',
  qualiteVideo: 'جودة الفيديو',
  qualiteAuto: 'تلقائي',
  qualiteAide: 'تلقائي: دقة الشاشة، حتى 1440p. تُنتج دقة 4K ملفات أكبر حجمًا.',
  compteARebours: 'العد التنازلي',
  compteAReboursAide: 'ثلاث ثوانٍ قبل البدء',
  inverserCamera: 'عكس الكاميرا',
  inverserCameraAide: 'تأثير المرآة على الفقاعة',
  sonOrdinateur: 'صوت الكمبيوتر',
  sonOrdinateurAide: 'يُسجَّل مع الميكروفون (فيديوهات، موسيقى، إشعارات)',
  surlignerClics: 'تمييز النقرات',
  surlignerClicsAideMac: 'في وضع الشاشة أو المنطقة. يطلب macOS إذن «مراقبة الإدخال».',
  surlignerClicsAide: 'في وضع الشاشة أو المنطقة: دائرة حمراء عند كل نقرة',
  zoomClics: 'التكبير عند النقرات',
  zoomClicsAide: 'في وضع الشاشة أو المنطقة: تُقترح عليك عمليات تكبير عند المونتاج',
  masquerIcones: 'إخفاء أيقونات سطح المكتب',
  masquerIconesAide: 'أثناء التسجيل، وتعود عند الإيقاف',
  raccourcisTitre: 'اختصارات لوحة المفاتيح',
  raccourciDemarrer: 'بدء / إيقاف',
  raccourciRepere: 'إضافة علامة (أثناء التسجيل)',
  raccourciCapture: 'لقطة شاشة',
  raccourciRechercher: 'بحث',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'الترجمة النصية',
  sousTitresLead: 'تفريغ نصي على هذا الكمبيوتر، دون إرسال الصوت.',
  genererAuto: 'الإنشاء تلقائيًا',
  genererAutoAide: 'فور انتهاء التسجيل، بعد تثبيت النموذج',
  langueParlee: 'اللغة المنطوقة',
  detecter: 'اكتشاف',
  langueFr: 'الفرنسية',
  langueEn: 'الإنجليزية',
  langueEs: 'الإسبانية',
  langueDe: 'الألمانية',
  langueIt: 'الإيطالية',
  languePt: 'البرتغالية',
  langueNl: 'الهولندية',
  langueAr: 'العربية',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'تم حذف نموذج التفريغ النصي',
  modeleTitre: 'نموذج التفريغ النصي',
  modeleLead: 'Whisper، يُنزَّل مرة واحدة ثم يُستخدم دون اتصال.',
  modeleTelechargement: 'التنزيل: {received} من {total}',
  modeleProgression: 'تنزيل النموذج',
  annulerTelechargement: 'إلغاء التنزيل',
  modeleInstalle: 'مثبّت · {size}',
  supprimerModele: 'حذف النموذج…',
  modeleNonInstalle: 'غير مثبّت · {size} للتنزيل',
  telechargerModele: 'تنزيل النموذج',
  supprimerModeleTitre: 'هل تريد حذف نموذج التفريغ النصي؟',
  supprimerModeleTexte:
    'يُحتفظ بالترجمات النصية المُنشأة. سيلزم تنزيل النموذج ({size}) مجددًا لتفريغ فيديوهات جديدة.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'التخزين',
  stockageLead: 'تبقى فيديوهاتك على هذا الكمبيوتر.',
  stockageUtilise: {
    zero: 'المستخدَم: {size} · {count} فيديو',
    one: 'المستخدَم: {size} · {count} فيديو',
    two: 'المستخدَم: {size} · {count} فيديو',
    few: 'المستخدَم: {size} · {count} فيديوهات',
    many: 'المستخدَم: {size} · {count} فيديو',
    other: 'المستخدَم: {size} · {count} فيديو',
  },
  ouvrirDossier: 'فتح المجلد',
  conservationTitre: 'الاحتفاظ',
  conservationLead:
    'تنتقل الفيديوهات المؤرشفة إلى سلة المهملات بعد هذه المدة، ثم تُمحى بعد 30 يومًا.',
  conservationLabel: 'مدة الاحتفاظ بالفيديوهات المؤرشفة',
  conservation6Mois: '6 أشهر',
  conservation1An: 'سنة واحدة',
  conservation2Ans: 'سنتان',
  conservationJamais: 'أبدًا',

  // screens/reglages/Reglages.tsx — About
  version: 'الإصدار {version}',
  licenceTexte: 'تطبيق حر ومجاني، تنشره Sargo Digital بموجب ترخيص Apache 2.0.',
  redemarrerInstaller: 'إعادة التشغيل والتثبيت',
  ouvrirPageProjet: 'فتح صفحة المشروع',
  rechercherMaj: 'البحث عن تحديث',
  licencesTitre: 'التراخيص والشيفرة المصدرية',
  licencesLead:
    'يعتمد Sargo Clip على برمجيات حرة، منها Electron وFFmpeg (ترخيص GPL) وONNX Runtime. الشيفرة المصدرية للتطبيق ولـ FFmpeg متاحة.',
  voirLicences: 'عرض التراخيص',
  codeSource: 'الشيفرة المصدرية',
  confidentialiteTitre: 'الخصوصية',
  confidentialiteLead:
    'لا حساب ولا إحصاءات استخدام. تبقى فيديوهاتك وتفريغاتك النصية وإعداداتك على هذا الكمبيوتر. لا يُستخدم الإنترنت إلا لتنزيل نموذج التفريغ النصي (إن وافقت) وللبحث عن التحديثات (يمكن إيقافه).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'لم يتم البحث عن تحديثات منذ بدء التشغيل.',
  majEtatRecherche: 'جارٍ البحث عن إصدار جديد…',
  majEtatAJour: 'لديك أحدث إصدار.',
  majEtatDisponible: 'الإصدار {version} متاح، جارٍ التنزيل…',
  majEtatTelechargement: 'جارٍ تنزيل الإصدار {version}: {percent}%',
  majEtatPrete: 'الإصدار {version} جاهز. أعد التشغيل لتثبيته.',
  majEtatNonPrisEnCharge:
    'التحديثات التلقائية متاحة في التطبيق المثبّت. يمكن تنزيل الإصدارات الجديدة من صفحة المشروع.',
} satisfies Catalog['reglages']
