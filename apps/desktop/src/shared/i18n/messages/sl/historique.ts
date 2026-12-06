import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Danes',
  hier: 'Včeraj',
  ajouteesRecemment: 'Nedavno dodano',
  enregistree: 'Posneto {quand}',
  ajoutee: 'Dodano {quand}',
  vueEnEntier: 'Ogledano v celoti',
  arreteeA: 'Ustavljeno pri {position} od {duree}',
  pasEncoreVue: 'Še ni ogledano',
  reprendre: 'Nadaljuj',
  revoir: 'Poglej znova',
  lire: 'Predvajaj',
  retirer: 'Odstrani „{title}“',
  maBibliotheque: 'Moja knjižnica',
  historique: 'Zgodovina',
  aRegarderPlusTard: 'Poglej pozneje',
  effacerHistorique: 'Počisti zgodovino',
  videHistoriqueTitre: 'Ni nedavno ogledanih videov',
  videHistoriqueTexte:
    'Videi, ki jih odprete, so prikazani tukaj, skupaj z mestom, kjer ste končali.',
  videPlusTardTitre: 'Zaenkrat ni ničesar za ogled',
  videPlusTardTexte: 'Dodajte video iz njegovega menija „…“, da ga pozneje najdete tukaj.',
} satisfies Catalog['historique']
