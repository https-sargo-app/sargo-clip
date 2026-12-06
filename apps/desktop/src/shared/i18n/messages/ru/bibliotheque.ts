import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Моя библиотека',
  nouveauDossier: 'Новая папка',
  nouvelleVideo: 'Новое видео',
  contenus: 'Содержимое',
  videos: 'Видео',
  archives: 'Архив',
  capturesEcran: 'Снимки экрана',
  corbeille: 'Корзина',
  nbVideos: {
    one: '{count} видео',
    few: '{count} видео',
    many: '{count} видео',
    other: '{count} видео',
  },
  videosImportees: {
    one: 'Импортировано {count} видео',
    few: 'Импортировано {count} видео',
    many: 'Импортировано {count} видео',
    other: 'Импортировано {count} видео',
  },
  formatNonPrisEnCharge: 'Формат не поддерживается: {fichiers}',
  dossiers: 'Папки',
  filtrerParTag: 'Фильтр по тегу',
  toutesMesVideos: 'Все мои видео',
  videArchivesTitre: 'Нет видео в архиве',
  videArchivesTexte:
    'Архивированные видео остаются на вашем компьютере и не загромождают библиотеку.',
  videFiltreTitre: 'Видео не найдены',
  videFiltreTexte: 'Попробуйте другой фильтр или другой запрос.',
  videTitre: 'Пока нет видео',
  videTexte:
    'Ваши записи появятся здесь сразу после завершения. Также можно перетащить видеофайл на эту страницу.',
  actionsGroupees: 'Групповые действия',
  selectionnees: {
    one: 'Выбрано: {count}',
    few: 'Выбрано: {count}',
    many: 'Выбрано: {count}',
    other: 'Выбрано: {count}',
  },
  deplacer: 'Переместить',
  archiver: 'Архивировать',
  supprimer: 'Удалить',
  annulerSelection: 'Снять выделение',
} satisfies Catalog['bibliotheque']
