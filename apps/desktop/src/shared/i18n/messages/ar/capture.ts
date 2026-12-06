import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    zero: '{count} لقطة',
    one: '{count} لقطة',
    two: '{count} لقطة',
    few: '{count} لقطات',
    many: '{count} لقطة',
    other: '{count} لقطة',
  },
  nbAnnotations: {
    zero: '{count} تعليق توضيحي',
    one: '{count} تعليق توضيحي',
    two: '{count} تعليق توضيحي',
    few: '{count} تعليقات توضيحية',
    many: '{count} تعليقًا توضيحيًا',
    other: '{count} تعليق توضيحي',
  },
  captureSupprimee: 'نُقلت اللقطة إلى سلة المهملات',
  aucuneCapture: 'لا توجد لقطات شاشة',
  aucuneCaptureTexte: 'التقط جزءًا من الشاشة، وأضف إليه تعليقات توضيحية، وشارك الصورة بنقرة واحدة.',
  prendreCapture: 'التقاط لقطة',
  ouRaccourci: 'أو {keys}',
  supprimerCapture: 'حذف «{title}»',
  supprimerCaptureTitre: 'هل تريد حذف هذه اللقطة؟',
  supprimerCaptureTexte: 'تُنقل الصورة إلى سلة مهملات الكمبيوتر مع تعليقاتها التوضيحية.',
  annuler: 'إلغاء',
  supprimer: 'حذف',

  // screens/capture/Zone.tsx
  choisirZone: 'اختيار المنطقة المراد التقاطها',
  glisserZone: 'اسحب لاختيار منطقة',
  toutEcran: 'الشاشة بأكملها',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'العودة إلى اللقطات',
  imageCopiee: 'تم نسخ الصورة إلى الحافظة',
  imageTelechargee: 'تم تنزيل الصورة',
  telechargementEchoue: 'تعذّر التنزيل.',
  echapRevenir: 'اضغط Esc للعودة إلى المحرر',
  quitter: 'خروج',
  retourBibliotheque: 'العودة إلى المكتبة',
  enregistrementEnCours: 'جارٍ الحفظ…',
  enregistree: 'تم الحفظ',
  afficherDossier: 'إظهار في المجلد',
  telechargerPng: 'تنزيل PNG',
  copierImage: 'نسخ الصورة',
  outilsAnnotation: 'أدوات التعليق التوضيحي',
  couleur: 'لون {name}',
  annotations: 'التعليقات التوضيحية',
  aucuneAnnotation:
    'اختر أداة من شريط الأدوات، ثم ارسم على الصورة. يُخفي التمويه المعلومات الحساسة.',
  supprimerAnnotation: 'حذف التعليق التوضيحي «{title}»',
  transformerVideo: 'تحويل إلى فيديو',
  transformerVideoTexte:
    'اشرح هذه اللقطة بصوت عالٍ: يعرض Sargo Clip الصورة بملء الشاشة ويفتح أداة التسجيل.',
  commenterVideo: 'التعليق بالفيديو',
  nouvelleCapture: 'لقطة جديدة',
  texteAnnotation: 'نص التعليق التوضيحي',
  votreTexte: 'نصّك',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'تعذّرت القراءة',
  canevasIndisponible: 'لوحة الرسم غير متاحة',
  exportImpossible: 'تعذّر التصدير',
  bandeauInvitation: 'احصل على نسختك مجانًا: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'تعذّر بدء التسجيل.',
  enregistrementInterrompu: 'انقطع التسجيل.',
} satisfies Catalog['capture']
