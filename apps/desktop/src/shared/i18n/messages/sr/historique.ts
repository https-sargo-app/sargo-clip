import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Данас',
  hier: 'Јуче',
  ajouteesRecemment: 'Недавно додато',
  enregistree: 'Снимљено {quand}',
  ajoutee: 'Додато {quand}',
  vueEnEntier: 'Одгледано до краја',
  arreteeA: 'Заустављено на {position} од {duree}',
  pasEncoreVue: 'Још није одгледано',
  reprendre: 'Настави',
  revoir: 'Погледај поново',
  lire: 'Пусти',
  retirer: 'Уклони „{title}“',
  maBibliotheque: 'Моја библиотека',
  historique: 'Историја',
  aRegarderPlusTard: 'Гледај касније',
  effacerHistorique: 'Обриши историју',
  videHistoriqueTitre: 'Нема недавно гледаних видео снимака',
  videHistoriqueTexte:
    'Видео снимци које отварате појављују се овде, заједно са местом где сте стали.',
  videPlusTardTitre: 'Засад нема ничега за гледање',
  videPlusTardTexte: 'Додајте видео из његовог менија „…“ да бисте га касније нашли овде.',
} satisfies Catalog['historique']
