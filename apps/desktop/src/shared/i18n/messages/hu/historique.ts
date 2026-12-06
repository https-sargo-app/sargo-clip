import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Ma',
  hier: 'Tegnap',
  ajouteesRecemment: 'Nemrég hozzáadva',
  enregistree: 'Rögzítve: {quand}',
  ajoutee: 'Hozzáadva: {quand}',
  vueEnEntier: 'Végignézve',
  arreteeA: 'Megállítva: {position} / {duree}',
  pasEncoreVue: 'Még nincs megnézve',
  reprendre: 'Folytatás',
  revoir: 'Újranézés',
  lire: 'Lejátszás',
  retirer: '„{title}” eltávolítása',
  maBibliotheque: 'Saját könyvtár',
  historique: 'Előzmények',
  aRegarderPlusTard: 'Megnézés később',
  effacerHistorique: 'Előzmények törlése',
  videHistoriqueTitre: 'Nincs nemrég megnézett videó',
  videHistoriqueTexte:
    'A megnyitott videók itt jelennek meg, azzal a ponttal együtt, ahol abbahagyta.',
  videPlusTardTitre: 'Még nincs megnézendő videó',
  videPlusTardTexte: 'Adjon hozzá egy videót a „…” menüjéből, hogy később itt megtalálja.',
} satisfies Catalog['historique']
