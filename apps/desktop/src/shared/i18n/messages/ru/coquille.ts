import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Основная навигация',
  accueil: 'Главная',
  maBibliotheque: 'Моя библиотека',
  aRegarderPlusTard: 'Смотреть позже',
  historique: 'История',
  reglages: 'Настройки',
  miseAJourPrete: 'Обновление готово',
  version: 'Версия {version}',
  redemarrer: 'Перезапустить',
  enregistrerVideo: 'Записать видео',
  rechercher: 'Поиск видео, папок и расшифровок',
  aLInstant: 'только что',
  erreurAutorisations:
    'У Sargo Clip нет доступа к экрану, камере или микрофону. Проверьте разрешения.',
  erreurIntrouvable: 'Выбранная камера или микрофон не найдены. Выберите другое устройство.',
  erreurOccupe: 'Камера или микрофон уже используются другим приложением.',
  erreurDemarrage: 'Не удалось начать запись.',
  erreurInconnue: 'Произошла ошибка. Повторите попытку чуть позже.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
