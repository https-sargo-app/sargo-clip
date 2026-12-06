import type { Catalog } from '../../types'

export default {
  aujourdhui: 'I dag',
  hier: 'I går',
  ajouteesRecemment: 'Nyligen tillagda',
  enregistree: 'Inspelad {quand}',
  ajoutee: 'Tillagd {quand}',
  vueEnEntier: 'Sedd till slutet',
  arreteeA: 'Stoppad vid {position} av {duree}',
  pasEncoreVue: 'Inte sedd än',
  reprendre: 'Fortsätt',
  revoir: 'Titta igen',
  lire: 'Spela upp',
  retirer: 'Ta bort ”{title}”',
  maBibliotheque: 'Mitt bibliotek',
  historique: 'Historik',
  aRegarderPlusTard: 'Titta senare',
  effacerHistorique: 'Rensa historiken',
  videHistoriqueTitre: 'Inga nyligen visade videor',
  videHistoriqueTexte: 'Videor som du öppnar visas här, tillsammans med var du slutade.',
  videPlusTardTitre: 'Inget att titta på än',
  videPlusTardTexte: 'Lägg till en video via dess meny ”…” för att hitta den här senare.',
} satisfies Catalog['historique']
