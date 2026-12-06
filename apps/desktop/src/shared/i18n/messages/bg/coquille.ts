import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Основна навигация',
  accueil: 'Начало',
  maBibliotheque: 'Моята библиотека',
  aRegarderPlusTard: 'За гледане по-късно',
  historique: 'История',
  reglages: 'Настройки',
  miseAJourPrete: 'Актуализацията е готова',
  version: 'Версия {version}',
  redemarrer: 'Рестартиране',
  enregistrerVideo: 'Запис на видео',
  rechercher: 'Търсене на видеа, папки и транскрипции',
  aLInstant: 'току-що',
  erreurAutorisations:
    'Sargo Clip няма достъп до екрана, камерата или микрофона. Проверете разрешенията.',
  erreurIntrouvable: 'Избраната камера или микрофон не са намерени. Изберете друго устройство.',
  erreurOccupe: 'Камерата или микрофонът вече се използва от друго приложение.',
  erreurDemarrage: 'Записът не можа да започне.',
  erreurInconnue: 'Възникна грешка. Опитайте отново след малко.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
