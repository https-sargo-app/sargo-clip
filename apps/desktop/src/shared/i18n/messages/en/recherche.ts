import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'title',
  trouveTag: 'tag',
  trouveChapitre: 'chapter',
  trouveTranscription: 'transcript',

  // SearchDialog.tsx — dialog
  rechercher: 'Search',
  placeholder: 'Search videos, folders, and transcripts',
  effacer: 'Clear',
  fermer: 'Close',
  filtreTout: 'All',
  filtreVideos: 'Videos',
  filtreDossiers: 'Folders',
  resultats: 'Results',
  videos: 'Videos',
  recentes: 'Recent',
  dossiers: 'Folders',
  dossierNbVideos: { one: 'Folder · {count} video', other: 'Folder · {count} videos' },
  aucunResultat: 'No results for “{query}”',
  aucunResultatAide:
    'Search covers titles, folders, chapters, #tags, and the words spoken in your videos.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navigate',
  ouvrir: 'open',
  lireAuMoment: 'play at the match',
  fermerRaccourci: 'close',
} satisfies Catalog['recherche']
