import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'tittel',
  trouveTag: 'tagg',
  trouveChapitre: 'kapittel',
  trouveTranscription: 'transkripsjon',

  // SearchDialog.tsx — dialog
  rechercher: 'Søk',
  placeholder: 'Søk i videoer, mapper og transkripsjoner',
  effacer: 'Tøm',
  fermer: 'Lukk',
  filtreTout: 'Alle',
  filtreVideos: 'Videoer',
  filtreDossiers: 'Mapper',
  resultats: 'Resultater',
  videos: 'Videoer',
  recentes: 'Nylige',
  dossiers: 'Mapper',
  dossierNbVideos: { one: 'Mappe · {count} video', other: 'Mappe · {count} videoer' },
  aucunResultat: 'Ingen resultater for «{query}»',
  aucunResultatAide:
    'Søket omfatter titler, mapper, kapitler, #tagger og det som blir sagt i videoene.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'naviger',
  ouvrir: 'åpne',
  lireAuMoment: 'spill av fra treffet',
  fermerRaccourci: 'lukk',
} satisfies Catalog['recherche']
