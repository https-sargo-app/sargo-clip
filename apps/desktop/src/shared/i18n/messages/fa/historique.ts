import type { Catalog } from '../../types'

export default {
  aujourdhui: 'امروز',
  hier: 'دیروز',
  ajouteesRecemment: 'افزوده‌شده‌های اخیر',
  enregistree: 'ضبط‌شده {quand}',
  ajoutee: 'افزوده‌شده {quand}',
  vueEnEntier: 'کامل تماشا شد',
  arreteeA: 'توقف در {position} از {duree}',
  pasEncoreVue: 'هنوز تماشا نشده',
  reprendre: 'ادامه',
  revoir: 'تماشای دوباره',
  lire: 'پخش',
  retirer: 'برداشتن «{title}»',
  maBibliotheque: 'کتابخانهٔ من',
  historique: 'تاریخچه',
  aRegarderPlusTard: 'تماشا در فرصت دیگر',
  effacerHistorique: 'پاک کردن تاریخچه',
  videHistoriqueTitre: 'اخیراً ویدیویی تماشا نشده',
  videHistoriqueTexte:
    'ویدیوهایی که باز می‌کنید اینجا نمایش داده می‌شوند، همراه با جایی که متوقف شدید.',
  videPlusTardTitre: 'فعلاً چیزی برای تماشا نیست',
  videPlusTardTexte: 'ویدیو را از منوی «…» آن اضافه کنید تا بعداً اینجا پیدایش کنید.',
} satisfies Catalog['historique']
