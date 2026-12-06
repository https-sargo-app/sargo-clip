import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Azi',
  hier: 'Ieri',
  ajouteesRecemment: 'Adăugate recent',
  enregistree: 'Înregistrat {quand}',
  ajoutee: 'Adăugat {quand}',
  vueEnEntier: 'Vizionat integral',
  arreteeA: 'Oprit la {position} din {duree}',
  pasEncoreVue: 'Nevizionat încă',
  reprendre: 'Reia',
  revoir: 'Revezi',
  lire: 'Redă',
  retirer: 'Elimină „{title}”',
  maBibliotheque: 'Biblioteca mea',
  historique: 'Istoric',
  aRegarderPlusTard: 'Vizionează mai târziu',
  effacerHistorique: 'Șterge istoricul',
  videHistoriqueTitre: 'Niciun videoclip vizionat recent',
  videHistoriqueTexte:
    'Videoclipurile pe care le deschideți apar aici, împreună cu locul unde ați rămas.',
  videPlusTardTitre: 'Nimic de vizionat deocamdată',
  videPlusTardTexte: 'Adăugați un videoclip din meniul său „…” pentru a-l regăsi aici mai târziu.',
} satisfies Catalog['historique']
