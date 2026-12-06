import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Dnes',
  hier: 'Včera',
  ajouteesRecemment: 'Nedávno pridané',
  enregistree: 'Nahrané {quand}',
  ajoutee: 'Pridané {quand}',
  vueEnEntier: 'Pozreté celé',
  arreteeA: 'Zastavené na {position} z {duree}',
  pasEncoreVue: 'Ešte nepozreté',
  reprendre: 'Pokračovať',
  revoir: 'Pozrieť znova',
  lire: 'Prehrať',
  retirer: 'Odstrániť „{title}“',
  maBibliotheque: 'Moja knižnica',
  historique: 'História',
  aRegarderPlusTard: 'Pozrieť neskôr',
  effacerHistorique: 'Vymazať históriu',
  videHistoriqueTitre: 'Žiadne nedávno pozreté videá',
  videHistoriqueTexte: 'Videá, ktoré otvoríte, sa tu zobrazia aj s miestom, kde ste skončili.',
  videPlusTardTitre: 'Zatiaľ tu nič nie je',
  videPlusTardTexte: 'Pridajte video z jeho ponuky „…“ a neskôr ho nájdete tu.',
} satisfies Catalog['historique']
