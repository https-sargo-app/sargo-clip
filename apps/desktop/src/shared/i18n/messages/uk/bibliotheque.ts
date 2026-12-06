import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Моя бібліотека',
  nouveauDossier: 'Нова папка',
  nouvelleVideo: 'Нове відео',
  contenus: 'Вміст',
  videos: 'Відео',
  archives: 'Архів',
  capturesEcran: 'Знімки екрана',
  corbeille: 'Кошик',
  nbVideos: {
    one: '{count} відео',
    few: '{count} відео',
    many: '{count} відео',
    other: '{count} відео',
  },
  videosImportees: {
    one: 'Імпортовано {count} відео',
    few: 'Імпортовано {count} відео',
    many: 'Імпортовано {count} відео',
    other: 'Імпортовано {count} відео',
  },
  formatNonPrisEnCharge: 'Формат не підтримується: {fichiers}',
  dossiers: 'Папки',
  filtrerParTag: 'Фільтр за тегом',
  toutesMesVideos: 'Усі мої відео',
  videArchivesTitre: 'Немає архівованих відео',
  videArchivesTexte:
    'Архівовані відео залишаються доступними за посиланням і не захаращують бібліотеку.',
  videFiltreTitre: 'Відео не знайдено',
  videFiltreTexte: 'Спробуйте інший фільтр або інший запит.',
  videTitre: 'Поки що немає відео',
  videTexte:
    'Ваші записи з’являться тут одразу після завершення. Також можна перетягнути відеофайл на цю сторінку.',
  actionsGroupees: 'Групові дії',
  selectionnees: {
    one: 'Вибрано: {count}',
    few: 'Вибрано: {count}',
    many: 'Вибрано: {count}',
    other: 'Вибрано: {count}',
  },
  deplacer: 'Перемістити',
  archiver: 'Архівувати',
  supprimer: 'Видалити',
  annulerSelection: 'Скасувати вибір',
} satisfies Catalog['bibliotheque']
