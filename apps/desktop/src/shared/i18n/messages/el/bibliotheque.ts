import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Η βιβλιοθήκη μου',
  nouveauDossier: 'Νέος φάκελος',
  nouvelleVideo: 'Νέο βίντεο',
  contenus: 'Περιεχόμενο',
  videos: 'Βίντεο',
  archives: 'Αρχείο',
  capturesEcran: 'Στιγμιότυπα οθόνης',
  corbeille: 'Κάδος',
  nbVideos: { one: '{count} βίντεο', other: '{count} βίντεο' },
  videosImportees: { one: 'Το βίντεο εισήχθη', other: 'Εισήχθησαν {count} βίντεο' },
  formatNonPrisEnCharge: 'Μη υποστηριζόμενη μορφή: {fichiers}',
  dossiers: 'Φάκελοι',
  filtrerParTag: 'Φιλτράρισμα κατά ετικέτα',
  toutesMesVideos: 'Όλα τα βίντεό μου',
  videArchivesTitre: 'Κανένα αρχειοθετημένο βίντεο',
  videArchivesTexte:
    'Τα αρχειοθετημένα βίντεο παραμένουν προσβάσιμα μέσω του συνδέσμου τους, χωρίς να γεμίζουν τη βιβλιοθήκη.',
  videFiltreTitre: 'Δεν βρέθηκαν βίντεο',
  videFiltreTexte: 'Δοκιμάστε άλλο φίλτρο ή άλλη αναζήτηση.',
  videTitre: 'Δεν υπάρχουν ακόμη βίντεο',
  videTexte:
    'Οι εγγραφές σας εμφανίζονται εδώ μόλις ολοκληρωθούν. Μπορείτε επίσης να σύρετε ένα αρχείο βίντεο σε αυτή τη σελίδα.',
  actionsGroupees: 'Μαζικές ενέργειες',
  selectionnees: { one: '{count} επιλεγμένο', other: '{count} επιλεγμένα' },
  deplacer: 'Μετακίνηση',
  archiver: 'Αρχειοθέτηση',
  supprimer: 'Διαγραφή',
  annulerSelection: 'Αναίρεση επιλογής',
} satisfies Catalog['bibliotheque']
