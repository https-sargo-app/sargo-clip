import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Tänään',
  hier: 'Eilen',
  ajouteesRecemment: 'Äskettäin lisätyt',
  enregistree: 'Nauhoitettu {quand}',
  ajoutee: 'Lisätty {quand}',
  vueEnEntier: 'Katsottu loppuun',
  arreteeA: 'Pysäytetty kohtaan {position} / {duree}',
  pasEncoreVue: 'Ei vielä katsottu',
  reprendre: 'Jatka',
  revoir: 'Katso uudelleen',
  lire: 'Toista',
  retirer: 'Poista ”{title}”',
  maBibliotheque: 'Oma kirjasto',
  historique: 'Historia',
  aRegarderPlusTard: 'Katso myöhemmin',
  effacerHistorique: 'Tyhjennä historia',
  videHistoriqueTitre: 'Ei äskettäin katsottuja videoita',
  videHistoriqueTexte: 'Avaamasi videot näkyvät täällä, samoin kohta, johon jäit.',
  videPlusTardTitre: 'Ei vielä katsottavaa',
  videPlusTardTexte: 'Lisää video sen ”…”-valikosta, niin löydät sen myöhemmin täältä.',
} satisfies Catalog['historique']
