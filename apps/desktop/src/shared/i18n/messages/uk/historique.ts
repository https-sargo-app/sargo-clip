import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Сьогодні',
  hier: 'Учора',
  ajouteesRecemment: 'Нещодавно додані',
  enregistree: 'Записано {quand}',
  ajoutee: 'Додано {quand}',
  vueEnEntier: 'Переглянуто повністю',
  arreteeA: 'Зупинено на {position} з {duree}',
  pasEncoreVue: 'Ще не переглянуто',
  reprendre: 'Продовжити',
  revoir: 'Переглянути знову',
  lire: 'Дивитися',
  retirer: 'Прибрати «{title}»',
  maBibliotheque: 'Моя бібліотека',
  historique: 'Історія',
  aRegarderPlusTard: 'Переглянути пізніше',
  effacerHistorique: 'Очистити історію',
  videHistoriqueTitre: 'Немає нещодавно переглянутих відео',
  videHistoriqueTexte:
    'Тут з’являться відео, які ви відкриваєте, із позначкою місця, де ви зупинилися.',
  videPlusTardTitre: 'Поки що нічого дивитися',
  videPlusTardTexte: 'Додайте відео через його меню «…», щоб потім знайти його тут.',
} satisfies Catalog['historique']
