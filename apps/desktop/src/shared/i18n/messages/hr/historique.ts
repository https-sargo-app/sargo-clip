import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Danas',
  hier: 'Jučer',
  ajouteesRecemment: 'Nedavno dodano',
  enregistree: 'Snimljeno {quand}',
  ajoutee: 'Dodano {quand}',
  vueEnEntier: 'Pogledano do kraja',
  arreteeA: 'Zaustavljeno na {position} od {duree}',
  pasEncoreVue: 'Još nije pogledano',
  reprendre: 'Nastavi',
  revoir: 'Pogledaj ponovno',
  lire: 'Reproduciraj',
  retirer: 'Ukloni „{title}“',
  maBibliotheque: 'Moja biblioteka',
  historique: 'Povijest',
  aRegarderPlusTard: 'Gledaj kasnije',
  effacerHistorique: 'Izbriši povijest',
  videHistoriqueTitre: 'Nema nedavno pogledanih videozapisa',
  videHistoriqueTexte:
    'Videozapisi koje otvorite prikazuju se ovdje, zajedno s mjestom gdje ste stali.',
  videPlusTardTitre: 'Zasad nema ničega za gledanje',
  videPlusTardTexte:
    'Dodajte videozapis iz njegova izbornika „…“ da biste ga kasnije pronašli ovdje.',
} satisfies Catalog['historique']
