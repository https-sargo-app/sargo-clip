import type { Catalog } from '../../types'

export default {
  aujourdhui: 'Σήμερα',
  hier: 'Χθες',
  ajouteesRecemment: 'Προστέθηκαν πρόσφατα',
  enregistree: 'Εγγράφηκε {quand}',
  ajoutee: 'Προστέθηκε {quand}',
  vueEnEntier: 'Προβλήθηκε ολόκληρο',
  arreteeA: 'Σταμάτησε στο {position} από {duree}',
  pasEncoreVue: 'Δεν έχει προβληθεί',
  reprendre: 'Συνέχιση',
  revoir: 'Ξανά',
  lire: 'Αναπαραγωγή',
  retirer: 'Αφαίρεση «{title}»',
  maBibliotheque: 'Η βιβλιοθήκη μου',
  historique: 'Ιστορικό',
  aRegarderPlusTard: 'Παρακολούθηση αργότερα',
  effacerHistorique: 'Διαγραφή ιστορικού',
  videHistoriqueTitre: 'Κανένα βίντεο δεν προβλήθηκε πρόσφατα',
  videHistoriqueTexte:
    'Τα βίντεο που ανοίγετε εμφανίζονται εδώ, μαζί με το σημείο όπου σταματήσατε.',
  videPlusTardTitre: 'Τίποτα για παρακολούθηση προς το παρόν',
  videPlusTardTexte: 'Προσθέστε ένα βίντεο από το μενού «…» για να το βρείτε εδώ αργότερα.',
} satisfies Catalog['historique']
