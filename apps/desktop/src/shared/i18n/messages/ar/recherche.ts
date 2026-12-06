import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'العنوان',
  trouveTag: 'الوسم',
  trouveChapitre: 'الفصل',
  trouveTranscription: 'التفريغ النصي',

  // SearchDialog.tsx — dialog
  rechercher: 'بحث',
  placeholder: 'البحث في الفيديوهات والمجلدات والتفريغات النصية',
  effacer: 'مسح',
  fermer: 'إغلاق',
  filtreTout: 'الكل',
  filtreVideos: 'الفيديوهات',
  filtreDossiers: 'المجلدات',
  resultats: 'النتائج',
  videos: 'الفيديوهات',
  recentes: 'الأخيرة',
  dossiers: 'المجلدات',
  dossierNbVideos: {
    zero: 'مجلد · {count} فيديو',
    one: 'مجلد · {count} فيديو',
    two: 'مجلد · {count} فيديو',
    few: 'مجلد · {count} فيديوهات',
    many: 'مجلد · {count} فيديو',
    other: 'مجلد · {count} فيديو',
  },
  aucunResultat: 'لا توجد نتائج لـ «{query}»',
  aucunResultatAide:
    'يشمل البحث العناوين والمجلدات والفصول و#الوسوم والكلام المنطوق في الفيديوهات.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'تنقّل',
  ouvrir: 'فتح',
  lireAuMoment: 'تشغيل عند الموضع المطابق',
  fermerRaccourci: 'إغلاق',
} satisfies Catalog['recherche']
