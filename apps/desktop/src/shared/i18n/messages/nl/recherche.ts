import type { Catalog } from '../../types'

export default {
  // SearchDialog.tsx — where the video was found (joined as a list: “Title and tag”)
  trouveTitre: 'titel',
  trouveTag: 'tag',
  trouveChapitre: 'hoofdstuk',
  trouveTranscription: 'transcriptie',

  // SearchDialog.tsx — dialog
  rechercher: 'Zoeken',
  placeholder: 'Zoek video’s, mappen en transcripties',
  effacer: 'Wissen',
  fermer: 'Sluiten',
  filtreTout: 'Alles',
  filtreVideos: 'Video’s',
  filtreDossiers: 'Mappen',
  resultats: 'Resultaten',
  videos: 'Video’s',
  recentes: 'Recent',
  dossiers: 'Mappen',
  dossierNbVideos: { one: 'Map · {count} video', other: 'Map · {count} video’s' },
  aucunResultat: 'Geen resultaten voor “{query}”',
  aucunResultatAide:
    'Er wordt gezocht in titels, mappen, hoofdstukken, #tags en de gesproken tekst in de video’s.',

  // SearchDialog.tsx — keyboard shortcuts in the footer
  naviguer: 'navigeren',
  ouvrir: 'openen',
  lireAuMoment: 'afspelen vanaf de vondst',
  fermerRaccourci: 'sluiten',
} satisfies Catalog['recherche']
