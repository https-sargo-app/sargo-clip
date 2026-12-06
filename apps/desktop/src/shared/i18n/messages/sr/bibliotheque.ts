import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Моја библиотека',
  nouveauDossier: 'Нова фасцикла',
  nouvelleVideo: 'Нови видео',
  contenus: 'Садржај',
  videos: 'Видео снимци',
  archives: 'Архива',
  capturesEcran: 'Снимци екрана',
  corbeille: 'Отпад',
  nbVideos: { one: '{count} видео', few: '{count} видеа', other: '{count} видеа' },
  videosImportees: {
    one: 'Увезен {count} видео',
    few: 'Увезена {count} видеа',
    other: 'Увезено {count} видеа',
  },
  formatNonPrisEnCharge: 'Формат није подржан: {fichiers}',
  dossiers: 'Фасцикле',
  filtrerParTag: 'Филтрирај по ознаци',
  toutesMesVideos: 'Сви моји видео снимци',
  videArchivesTitre: 'Нема архивираних видео снимака',
  videArchivesTexte:
    'Архивирани видео снимци остају доступни преко линка, а не претрпавају библиотеку.',
  videFiltreTitre: 'Није пронађен ниједан видео',
  videFiltreTexte: 'Пробајте други филтер или другу претрагу.',
  videTitre: 'Још нема видео снимака',
  videTexte:
    'Ваши снимци се овде појављују чим се заврше. Можете и да превучете видео датотеку на ову страницу.',
  actionsGroupees: 'Групне радње',
  selectionnees: {
    one: 'Изабрано: {count}',
    few: 'Изабрано: {count}',
    other: 'Изабрано: {count}',
  },
  deplacer: 'Премести',
  archiver: 'Архивирај',
  supprimer: 'Избриши',
  annulerSelection: 'Поништи избор',
} satisfies Catalog['bibliotheque']
