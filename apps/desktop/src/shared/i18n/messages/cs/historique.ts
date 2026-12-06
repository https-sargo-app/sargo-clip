import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Dnes',
  hier: 'Včera',
  ajouteesRecemment: 'Nedávno přidaná',
  enregistree: 'Nahráno {quand}',
  ajoutee: 'Přidáno {quand}',
  vueEnEntier: 'Zhlédnuto celé',
  arreteeA: 'Zastaveno v {position} z {duree}',
  pasEncoreVue: 'Zatím nezhlédnuto',
  reprendre: 'Pokračovat',
  revoir: 'Přehrát znovu',
  lire: 'Přehrát',
  retirer: 'Odebrat „{title}“',
  maBibliotheque: 'Moje knihovna',
  historique: 'Historie',
  aRegarderPlusTard: 'Zhlédnout později',
  effacerHistorique: 'Vymazat historii',
  videHistoriqueTitre: 'Žádná nedávno zhlédnutá videa',
  videHistoriqueTexte: 'Videa, která otevřete, se tu zobrazí i s místem, kde jste skončili.',
  videPlusTardTitre: 'Zatím tu nic není',
  videPlusTardTexte: 'Přidejte video z jeho nabídky „…“ a později ho najdete tady.',
} satisfies Catalog['historique']
