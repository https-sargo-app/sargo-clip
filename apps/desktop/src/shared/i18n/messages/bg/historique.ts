import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Днес',
  hier: 'Вчера',
  ajouteesRecemment: 'Наскоро добавени',
  enregistree: 'Записано {quand}',
  ajoutee: 'Добавено {quand}',
  vueEnEntier: 'Изгледано докрай',
  arreteeA: 'Спряно на {position} от {duree}',
  pasEncoreVue: 'Още не е гледано',
  reprendre: 'Продължаване',
  revoir: 'Ново гледане',
  lire: 'Пускане',
  retirer: 'Премахване на „{title}“',
  maBibliotheque: 'Моята библиотека',
  historique: 'История',
  aRegarderPlusTard: 'За гледане по-късно',
  effacerHistorique: 'Изчистване на историята',
  videHistoriqueTitre: 'Няма скоро гледани видеа',
  videHistoriqueTexte:
    'Видеата, които отваряте, се показват тук заедно с мястото, докъдето сте стигнали.',
  videPlusTardTitre: 'Засега няма нищо за гледане',
  videPlusTardTexte: 'Добавете видео от менюто му „…“, за да го намерите тук по-късно.',
} satisfies Catalog['historique']
