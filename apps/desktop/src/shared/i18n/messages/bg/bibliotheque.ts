import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Моята библиотека',
  nouveauDossier: 'Нова папка',
  nouvelleVideo: 'Ново видео',
  contenus: 'Съдържание',
  videos: 'Видеа',
  archives: 'Архив',
  capturesEcran: 'Екранни снимки',
  corbeille: 'Кошче',
  nbVideos: { one: '{count} видео', other: '{count} видеа' },
  videosImportees: { one: 'Видеото е импортирано', other: 'Импортирани видеа: {count}' },
  formatNonPrisEnCharge: 'Неподдържан формат: {fichiers}',
  dossiers: 'Папки',
  filtrerParTag: 'Филтриране по етикет',
  toutesMesVideos: 'Всички мои видеа',
  videArchivesTitre: 'Няма архивирани видеа',
  videArchivesTexte:
    'Архивираните видеа остават достъпни чрез връзката си, без да претрупват библиотеката.',
  videFiltreTitre: 'Не са намерени видеа',
  videFiltreTexte: 'Опитайте с друг филтър или друго търсене.',
  videTitre: 'Все още няма видеа',
  videTexte:
    'Записите ви се показват тук веднага щом приключат. Можете също да плъзнете видеофайл върху тази страница.',
  actionsGroupees: 'Групови действия',
  selectionnees: { one: 'Избрани: {count}', other: 'Избрани: {count}' },
  deplacer: 'Преместване',
  archiver: 'Архивиране',
  supprimer: 'Изтриване',
  annulerSelection: 'Отмяна на избора',
} satisfies Catalog['bibliotheque']
