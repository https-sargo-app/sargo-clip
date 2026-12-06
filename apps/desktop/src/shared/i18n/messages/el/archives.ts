import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Η βιβλιοθήκη μου',
  archives: 'Αρχείο',
  corbeille: 'Κάδος',
  viderCorbeille: 'Άδειασμα κάδου',
  onglets: 'Αρχείο και κάδος',
  infoArchives:
    'Ένα αρχειοθετημένο βίντεο εξαφανίζεται από τη βιβλιοθήκη, αλλά παραμένει στον υπολογιστή σας.',
  infoCorbeille: 'Τα βίντεο μένουν 30 ημέρες στον κάδο και μετά διαγράφονται οριστικά.',
  videArchivesTitre: 'Κανένα αρχειοθετημένο βίντεο',
  videArchivesTexte:
    'Αρχειοθετήστε ένα βίντεο από το μενού «…» για να το φυλάξετε χωρίς να το διαγράψετε.',
  videCorbeilleTitre: 'Ο κάδος είναι άδειος',
  videCorbeilleTexte: 'Τα διαγραμμένα βίντεο εμφανίζονται εδώ για 30 ημέρες.',
  tableauArchives: 'Αρχειοθετημένα βίντεο',
  tableauCorbeille: 'Διαγραμμένα βίντεο',
  colonneSelection: 'Επιλογή',
  colonneVideo: 'Βίντεο',
  colonneArchivee: 'Αρχειοθέτηση',
  colonneSupprimee: 'Διαγραφή',
  colonneDuree: 'Διάρκεια',
  colonneActions: 'Ενέργειες',
  selectionner: 'Επιλογή «{title}»',
  archiveeLe: 'Αρχειοθετήθηκε στις {date}',
  supprimeeAujourdhui: 'Διαγράφηκε σήμερα',
  supprimeeIlYa: {
    one: 'Διαγράφηκε πριν από {count} ημέρα',
    other: 'Διαγράφηκε πριν από {count} ημέρες',
  },
  effaceeDans: {
    one: 'Οριστική διαγραφή σε {count} ημέρα',
    other: 'Οριστική διαγραφή σε {count} ημέρες',
  },
  restaurer: 'Επαναφορά',
  supprimer: 'Διαγραφή',
  actionsGroupees: 'Μαζικές ενέργειες',
  selectionnees: { one: '{count} επιλεγμένο', other: '{count} επιλεγμένα' },
  supprimerDefinitivement: 'Οριστική διαγραφή',
  mettreCorbeille: 'Μεταφορά στον κάδο',
  restauree: 'Το «{title}» επανήλθε στη βιβλιοθήκη',
  restaurees: { one: 'Επαναφέρθηκε {count} βίντεο', other: 'Επαναφέρθηκαν {count} βίντεο' },
  deplaceeCorbeille: 'Το βίντεο μεταφέρθηκε στον κάδο',
  deplacees: { one: 'Μετακινήθηκε {count} βίντεο', other: 'Μετακινήθηκαν {count} βίντεο' },
  supprimeeDefinitivement: 'Το βίντεο διαγράφηκε οριστικά',
  supprimeesDefinitivement: {
    one: 'Διαγράφηκε οριστικά {count} βίντεο',
    other: 'Διαγράφηκαν οριστικά {count} βίντεο',
  },
  confirmerUne: 'Οριστική διαγραφή του «{title}»;',
  confirmerPlusieurs: {
    one: 'Οριστική διαγραφή {count} βίντεο;',
    other: 'Οριστική διαγραφή {count} βίντεο;',
  },
  confirmerDescription:
    'Η ενέργεια δεν αναιρείται: το βίντεο και τα αρχεία του θα διαγραφούν από τον υπολογιστή σας.',
  annuler: 'Ακύρωση',
} satisfies Catalog['archives']
