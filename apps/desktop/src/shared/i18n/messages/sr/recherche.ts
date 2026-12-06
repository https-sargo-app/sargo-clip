import type { Catalog } from '../../types'

export default {
  trouveTitre: 'наслов',
  trouveTag: 'ознака',
  trouveChapitre: 'поглавље',
  trouveTranscription: 'транскрипција',
  rechercher: 'Претражи',
  placeholder: 'Претражите видео снимке, фасцикле и транскрипције',
  effacer: 'Обриши',
  fermer: 'Затвори',
  filtreTout: 'Све',
  filtreVideos: 'Видео снимци',
  filtreDossiers: 'Фасцикле',
  resultats: 'Резултати',
  videos: 'Видео снимци',
  recentes: 'Недавно',
  dossiers: 'Фасцикле',
  dossierNbVideos: {
    one: 'Фасцикла · {count} видео',
    few: 'Фасцикла · {count} видеа',
    other: 'Фасцикла · {count} видеа',
  },
  aucunResultat: 'Нема резултата за „{query}“',
  aucunResultatAide:
    'Претрага обухвата наслове, фасцикле, поглавља, #ознаке и изговорени текст у видео снимцима.',
  naviguer: 'кретање',
  ouvrir: 'отвори',
  lireAuMoment: 'пусти од пронађеног места',
  fermerRaccourci: 'затвори',
} satisfies Catalog['recherche']
