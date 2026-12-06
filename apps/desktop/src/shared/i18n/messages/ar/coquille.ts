import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'التنقل الرئيسي',
  accueil: 'الرئيسية',
  maBibliotheque: 'مكتبتي',
  aRegarderPlusTard: 'المشاهدة لاحقًا',
  historique: 'السجل',
  reglages: 'الإعدادات',
  miseAJourPrete: 'التحديث جاهز',
  version: 'الإصدار {version}',
  redemarrer: 'إعادة التشغيل',
  enregistrerVideo: 'تسجيل فيديو',
  rechercher: 'البحث في الفيديوهات والمجلدات والتفريغات النصية',
  aLInstant: 'الآن',
  erreurAutorisations:
    'لا يملك Sargo Clip إذن الوصول إلى الشاشة أو الكاميرا أو الميكروفون. تحقق من الأذونات.',
  erreurIntrouvable: 'تعذّر العثور على الكاميرا أو الميكروفون المحدد. اختر جهازًا آخر.',
  erreurOccupe: 'الكاميرا أو الميكروفون قيد الاستخدام من قِبل تطبيق آخر.',
  erreurDemarrage: 'تعذّر بدء التسجيل.',
  erreurInconnue: 'حدث خطأ. أعد المحاولة بعد قليل.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
