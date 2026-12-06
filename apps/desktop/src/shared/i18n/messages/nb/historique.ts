import type { Catalog } from '../../types'

export default {
  aujourdhui: 'I dag',
  hier: 'I går',
  ajouteesRecemment: 'Nylig lagt til',
  enregistree: 'Tatt opp {quand}',
  ajoutee: 'Lagt til {quand}',
  vueEnEntier: 'Sett til slutten',
  arreteeA: 'Stoppet ved {position} av {duree}',
  pasEncoreVue: 'Ikke sett ennå',
  reprendre: 'Fortsett',
  revoir: 'Se igjen',
  lire: 'Spill av',
  retirer: 'Fjern «{title}»',
  maBibliotheque: 'Mitt bibliotek',
  historique: 'Historikk',
  aRegarderPlusTard: 'Se senere',
  effacerHistorique: 'Tøm historikken',
  videHistoriqueTitre: 'Ingen nylig sette videoer',
  videHistoriqueTexte: 'Videoer du åpner, vises her, sammen med hvor du stoppet.',
  videPlusTardTitre: 'Ingenting å se ennå',
  videPlusTardTexte: 'Legg til en video fra «…»-menyen for å finne den her senere.',
} satisfies Catalog['historique']
