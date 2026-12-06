import type { Catalog } from '../../types'

export default {
  trouveTitre: 'заглавие',
  trouveTag: 'етикет',
  trouveChapitre: 'глава',
  trouveTranscription: 'транскрипция',
  rechercher: 'Търсене',
  placeholder: 'Търсене на видеа, папки и транскрипции',
  effacer: 'Изчистване',
  fermer: 'Затваряне',
  filtreTout: 'Всичко',
  filtreVideos: 'Видеа',
  filtreDossiers: 'Папки',
  resultats: 'Резултати',
  videos: 'Видеа',
  recentes: 'Скорошни',
  dossiers: 'Папки',
  dossierNbVideos: { one: 'Папка · {count} видео', other: 'Папка · {count} видеа' },
  aucunResultat: 'Няма резултати за „{query}“',
  aucunResultatAide:
    'Търсенето обхваща заглавията, папките, главите, #етикетите и изговорения текст във видеата.',
  naviguer: 'придвижване',
  ouvrir: 'отваряне',
  lireAuMoment: 'пускане от намереното място',
  fermerRaccourci: 'затваряне',
} satisfies Catalog['recherche']
