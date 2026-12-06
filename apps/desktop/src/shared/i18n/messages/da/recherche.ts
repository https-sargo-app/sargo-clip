import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'titel',
  trouveTag: 'tag',
  trouveChapitre: 'kapitel',
  trouveTranscription: 'transskription',

  // SearchDialog.tsx — dialog
  rechercher: 'Søg',
  placeholder: 'Søg i videoer, mapper og transskriptioner',
  effacer: 'Ryd',
  fermer: 'Luk',
  filtreTout: 'Alle',
  filtreVideos: 'Videoer',
  filtreDossiers: 'Mapper',
  resultats: 'Resultater',
  videos: 'Videoer',
  recentes: 'Seneste',
  dossiers: 'Mapper',
  dossierNbVideos: { one: 'Mappe · {count} video', other: 'Mappe · {count} videoer' },
  aucunResultat: 'Ingen resultater for »{query}«',
  aucunResultatAide:
    'Søgningen omfatter titler, mapper, kapitler, #tags og det, der bliver sagt i videoerne.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'naviger',
  ouvrir: 'åbn',
  lireAuMoment: 'afspil ved fundet',
  fermerRaccourci: 'luk',
} satisfies Catalog['recherche']
