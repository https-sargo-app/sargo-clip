import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Heute',
  hier: 'Gestern',
  ajouteesRecemment: 'Kürzlich hinzugefügt',
  enregistree: 'Aufgenommen {quand}',
  ajoutee: 'Hinzugefügt {quand}',
  vueEnEntier: 'Ganz angesehen',
  arreteeA: 'Gestoppt bei {position} von {duree}',
  pasEncoreVue: 'Noch nicht angesehen',
  reprendre: 'Fortsetzen',
  revoir: 'Erneut ansehen',
  lire: 'Abspielen',
  retirer: '„{title}“ entfernen',
  maBibliotheque: 'Meine Bibliothek',
  historique: 'Verlauf',
  aRegarderPlusTard: 'Später ansehen',
  effacerHistorique: 'Verlauf löschen',
  videHistoriqueTitre: 'Keine kürzlich angesehenen Videos',
  videHistoriqueTexte:
    'Videos, die Sie öffnen, erscheinen hier – mit der Stelle, an der Sie aufgehört haben.',
  videPlusTardTitre: 'Noch nichts zum Ansehen',
  videPlusTardTexte:
    'Fügen Sie ein Video über sein Menü „…“ hinzu, um es später hier wiederzufinden.',
} satisfies Catalog['historique']
