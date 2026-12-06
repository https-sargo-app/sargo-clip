import type { Catalog } from '../../types'

export default {
  aujourdhui: 'اليوم',
  hier: 'أمس',
  ajouteesRecemment: 'المضافة مؤخرًا',
  enregistree: 'سُجّل {quand}',
  ajoutee: 'أُضيف {quand}',
  vueEnEntier: 'تمت مشاهدته بالكامل',
  arreteeA: 'توقف عند {position} من {duree}',
  pasEncoreVue: 'لم تتم مشاهدته بعد',
  reprendre: 'استئناف',
  revoir: 'إعادة المشاهدة',
  lire: 'تشغيل',
  retirer: 'إزالة «{title}»',
  maBibliotheque: 'مكتبتي',
  historique: 'السجل',
  aRegarderPlusTard: 'المشاهدة لاحقًا',
  effacerHistorique: 'مسح السجل',
  videHistoriqueTitre: 'لم تُشاهَد أي فيديوهات مؤخرًا',
  videHistoriqueTexte: 'تظهر هنا الفيديوهات التي تفتحها، مع الموضع الذي توقفت عنده.',
  videPlusTardTitre: 'لا شيء للمشاهدة حاليًا',
  videPlusTardTexte: 'أضف فيديو من قائمته «…» لتجده هنا لاحقًا.',
} satisfies Catalog['historique']
