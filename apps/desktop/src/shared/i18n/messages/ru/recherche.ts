import type { Catalog } from '../../types'

export default {
  trouveTitre: 'название',
  trouveTag: 'тег',
  trouveChapitre: 'глава',
  trouveTranscription: 'расшифровка',
  rechercher: 'Поиск',
  placeholder: 'Поиск видео, папок и расшифровок',
  effacer: 'Очистить',
  fermer: 'Закрыть',
  filtreTout: 'Все',
  filtreVideos: 'Видео',
  filtreDossiers: 'Папки',
  resultats: 'Результаты',
  videos: 'Видео',
  recentes: 'Недавние',
  dossiers: 'Папки',
  dossierNbVideos: {
    one: 'Папка · {count} видео',
    few: 'Папка · {count} видео',
    many: 'Папка · {count} видео',
    other: 'Папка · {count} видео',
  },
  aucunResultat: 'По запросу «{query}» ничего не найдено',
  aucunResultatAide:
    'Поиск ведётся по названиям, папкам, главам, #тегам и тексту, произнесённому в видео.',
  naviguer: 'перемещение',
  ouvrir: 'открыть',
  lireAuMoment: 'смотреть с найденного места',
  fermerRaccourci: 'закрыть',
} satisfies Catalog['recherche']
