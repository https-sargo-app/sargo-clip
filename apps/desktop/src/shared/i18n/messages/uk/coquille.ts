import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Основна навігація',
  accueil: 'Головна',
  maBibliotheque: 'Моя бібліотека',
  aRegarderPlusTard: 'Переглянути пізніше',
  historique: 'Історія',
  reglages: 'Налаштування',
  miseAJourPrete: 'Оновлення готове',
  version: 'Версія {version}',
  redemarrer: 'Перезапустити',
  enregistrerVideo: 'Записати відео',
  rechercher: 'Пошук відео, папок і транскрипцій',
  aLInstant: 'щойно',
  erreurAutorisations:
    'Sargo Clip не має доступу до екрана, камери чи мікрофона. Перевірте дозволи.',
  erreurIntrouvable: 'Вибрану камеру чи мікрофон не знайдено. Виберіть інший пристрій.',
  erreurOccupe: 'Камера чи мікрофон уже використовується іншою програмою.',
  erreurDemarrage: 'Не вдалося почати запис.',
  erreurInconnue: 'Сталася помилка. Спробуйте ще раз за мить.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
