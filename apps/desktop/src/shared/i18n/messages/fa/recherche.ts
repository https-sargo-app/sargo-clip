import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'عنوان',
  trouveTag: 'برچسب',
  trouveChapitre: 'فصل',
  trouveTranscription: 'رونویسی',

  // SearchDialog.tsx — dialog
  rechercher: 'جستجو',
  placeholder: 'جستجوی ویدیوها، پوشه‌ها و رونویسی‌ها',
  effacer: 'پاک کردن',
  fermer: 'بستن',
  filtreTout: 'همه',
  filtreVideos: 'ویدیوها',
  filtreDossiers: 'پوشه‌ها',
  resultats: 'نتایج',
  videos: 'ویدیوها',
  recentes: 'اخیر',
  dossiers: 'پوشه‌ها',
  dossierNbVideos: { one: 'پوشه · {count} ویدیو', other: 'پوشه · {count} ویدیو' },
  aucunResultat: 'نتیجه‌ای برای «{query}» نیست',
  aucunResultatAide: 'جستجو شامل عنوان‌ها، پوشه‌ها، فصل‌ها، #برچسب‌ها و گفتار ویدیوها می‌شود.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'پیمایش',
  ouvrir: 'باز کردن',
  lireAuMoment: 'پخش از لحظهٔ یافته‌شده',
  fermerRaccourci: 'بستن',
} satisfies Catalog['recherche']
