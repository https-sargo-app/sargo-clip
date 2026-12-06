import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Сегодня',
  hier: 'Вчера',
  ajouteesRecemment: 'Недавно добавленные',
  enregistree: 'Записано {quand}',
  ajoutee: 'Добавлено {quand}',
  vueEnEntier: 'Просмотрено полностью',
  arreteeA: 'Остановлено на {position} из {duree}',
  pasEncoreVue: 'Ещё не просмотрено',
  reprendre: 'Продолжить',
  revoir: 'Пересмотреть',
  lire: 'Смотреть',
  retirer: 'Убрать «{title}»',
  maBibliotheque: 'Моя библиотека',
  historique: 'История',
  aRegarderPlusTard: 'Смотреть позже',
  effacerHistorique: 'Очистить историю',
  videHistoriqueTitre: 'Нет недавно просмотренных видео',
  videHistoriqueTexte:
    'Здесь появятся видео, которые вы открываете, с отметкой места, где вы остановились.',
  videPlusTardTitre: 'Пока нечего смотреть',
  videPlusTardTexte: 'Добавьте видео через его меню «…», чтобы потом найти его здесь.',
} satisfies Catalog['historique']
