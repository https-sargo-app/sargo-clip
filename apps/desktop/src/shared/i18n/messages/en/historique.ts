import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Today',
  hier: 'Yesterday',
  ajouteesRecemment: 'Recently added',
  enregistree: 'Recorded {quand}',
  ajoutee: 'Added {quand}',
  vueEnEntier: 'Watched to the end',
  arreteeA: 'Stopped at {position} of {duree}',
  pasEncoreVue: 'Not watched yet',
  reprendre: 'Resume',
  revoir: 'Watch again',
  lire: 'Play',
  retirer: 'Remove “{title}”',
  maBibliotheque: 'My library',
  historique: 'History',
  aRegarderPlusTard: 'Watch later',
  effacerHistorique: 'Clear history',
  videHistoriqueTitre: 'No recently watched videos',
  videHistoriqueTexte: 'Videos you open show up here, along with where you left off.',
  videPlusTardTitre: 'Nothing to watch yet',
  videPlusTardTexte: 'Add a video from its “…” menu to find it here later.',
} satisfies Catalog['historique']
