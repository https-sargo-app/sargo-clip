import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'إلغاء',
  termine: 'تم',
  fermer: 'إغلاق',
  camera: 'الكاميرا',
  apercuCamera: 'معاينة الكاميرا',
  niveauMicro: 'مستوى الميكروفون',
  notesOrateur: 'ملاحظات المتحدث',
  couleurLibre: 'لون مخصص',
  aucuneCamera: 'لم يتم اكتشاف أي كاميرا',
  pourcentage: '{value}%',
  secondes: '{seconds} ث',

  // Blur.tsx
  flouTitre: 'مناطق التمويه',
  flouChoisirZones: 'اختيار المناطق المراد تمويهها',
  zoneFloutee: 'منطقة مموّهة',
  retirerZoneFloutee: 'إزالة المنطقة المموّهة {number}',
  flouMaximum: {
    zero: '{count} منطقة كحد أقصى',
    one: '{count} منطقة كحد أقصى',
    two: '{count} منطقة كحد أقصى',
    few: '{count} مناطق كحد أقصى',
    many: '{count} منطقةً كحد أقصى',
    other: '{count} منطقة كحد أقصى',
  },
  flouConsigne: 'اسحب لاختيار المناطق المراد تمويهها',
  toutEffacer: 'مسح الكل',

  // Bubble.tsx
  bulleTitre: 'فقاعة الكاميرا',
  afficherCamera: 'إظهار الكاميرا',
  tailleEtFormeBulle: 'حجم الفقاعة وشكلها',
  tailleBulle: 'حجم الفقاعة',
  reglagesCamera: 'إعدادات الكاميرا',
  fermerPanneauCamera: 'إغلاق لوحة الكاميرا',
  forme: 'الشكل',
  filtre: 'الفلتر',
  arrierePlan: 'الخلفية',
  aucunArrierePlan: 'بلا خلفية',
  flouLeger: 'تمويه خفيف',
  flouFort: 'تمويه قوي',
  fondGrisClair: 'خلفية رمادية فاتحة',
  fondGris: 'خلفية رمادية',
  fondNoir: 'خلفية سوداء',
  imageArrierePlan: 'صورة خلفية…',
  preparationDetourage: 'جارٍ تحضير عزل الخلفية…',
  arrierePlansIndisponibles: 'الخلفيات غير متاحة على هذا الكمبيوتر (يلزم تسريع الرسومات).',
  effetMiroir: 'تأثير المرآة',

  // CameraStage.tsx
  cameraSeule: 'الكاميرا فقط',
  imageCamera: 'صورة الكاميرا',
  quitterPleinEcran: 'إنهاء ملء الشاشة',
  pleinEcran: 'ملء الشاشة',

  // Controls.tsx
  controlesEnregistrement: 'عناصر التحكم في التسجيل',
  arreterEtTerminer: 'إيقاف وإنهاء',
  reprendre: 'استئناف',
  pause: 'إيقاف مؤقت',
  revenirEtRogner: 'الرجوع والقص',
  dureeEnregistree: 'المدة المسجّلة',
  microMuetDetail: 'لا يُلتقط أي صوت: تحقق من أن الميكروفون غير مكتوم أو مفصول.',
  microMuet: 'الميكروفون مكتوم؟',
  ajouterRepere: 'إضافة علامة',
  ajouterRepereRaccourci: 'إضافة علامة ({keys})',
  repereAjoute: 'تمت إضافة العلامة {number}',
  dessinerEcran: 'الرسم على الشاشة',
  recommencer: 'البدء من جديد',
  annulerEtSupprimer: 'إلغاء وحذف',

  // Draw.tsx
  dessinEcran: 'الرسم على الشاشة',
  outilsDessin: 'أدوات الرسم',

  // Notes.tsx
  notes: 'الملاحظات',
  terminer: 'تم',
  modifier: 'تعديل',
  fermerNotes: 'إغلاق الملاحظات',
  texteNotes: 'نص الملاحظات',
  notesExemple: '# مقدمة\nاكتب ملاحظاتك هنا. السطر الذي يبدأ بـ # يصبح عنوانًا.',
  aucuneNote: 'لا توجد ملاحظات. اختر «تعديل» لكتابتها.',
  pauseDefilement: 'إيقاف التمرير مؤقتًا',
  lancerDefilement: 'بدء التمرير',
  vitesse: 'السرعة',
  vitesseDefilement: 'سرعة التمرير',

  // Ready.tsx
  videoPrete: 'الفيديو جاهز',
  enregistreeLocalement: 'تم الحفظ على هذا الكمبيوتر بتنسيق MP4.',
  afficherDansDossier: 'إظهار في المجلد',
  ouvrirVideo: 'فتح الفيديو',
  partager: 'مشاركة',
  refaireEnregistrement: 'التسجيل من جديد',
  finalisation: 'جارٍ إنهاء الفيديو…',
  conversionLocale: 'جارٍ التحويل إلى MP4 على هذا الكمبيوتر.',
  conversionVideo: 'تحويل الفيديو',

  // RecordZone.tsx
  choisirZone: 'اختيار المنطقة المراد تسجيلها',
  zoneConsigne: 'اسحب لاختيار المنطقة المراد تسجيلها',

  // Studio.tsx
  fondStudio: 'خلفية الاستوديو',
  choisirFenetre: 'اختيار النافذة المراد تسجيلها',
  choisirFenetreNommee: 'اختيار «{name}»',
  enregistrerFenetreNommee: 'تسجيل النافذة «{name}»',
  fenetresOuvertes: 'النوافذ المفتوحة',
  rechercheFenetres: 'جارٍ البحث عن النوافذ…',
  fenetreConsigne: 'مرّر المؤشر فوق نافذة، ثم انقر لتسجيلها',
  fenetreChoisie: 'النافذة المحددة',

  // Trim.tsx
  secondesRognees: 'تم قص {seconds} ث',
  retablir: 'استعادة',
  reprendreEnregistrement: 'استئناف التسجيل',
  rognerFin: 'قص نهاية التسجيل',
  dureeARogner: 'المدة المراد قصها',
  quitter: 'إغلاق',
  rognerResume: 'سيتم قصها · يمكن استعادتها حتى نهاية التسجيل',
  rogner: 'قص',
} satisfies Catalog['enregistreur']
