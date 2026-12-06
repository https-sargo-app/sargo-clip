import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Ακύρωση',
  termine: 'Τέλος',
  fermer: 'Κλείσιμο',
  camera: 'Κάμερα',
  apercuCamera: 'Προεπισκόπηση κάμερας',
  niveauMicro: 'Στάθμη μικροφώνου',
  notesOrateur: 'Σημειώσεις ομιλητή',
  couleurLibre: 'Προσαρμοσμένο χρώμα',
  aucuneCamera: 'Δεν εντοπίστηκε κάμερα',
  pourcentage: '{value}%',
  secondes: '{seconds} δευτ.',

  // Blur.tsx
  flouTitre: 'Περιοχές για θάμπωμα',
  flouChoisirZones: 'Επιλογή περιοχών για θάμπωμα',
  zoneFloutee: 'Θαμπωμένη περιοχή',
  retirerZoneFloutee: 'Αφαίρεση θαμπωμένης περιοχής {number}',
  flouMaximum: { one: 'Έως {count} περιοχή', other: 'Έως {count} περιοχές' },
  flouConsigne: 'Σύρετε για να επιλέξετε τις περιοχές για θάμπωμα',
  toutEffacer: 'Διαγραφή όλων',

  // Bubble.tsx
  bulleTitre: 'Φυσαλίδα κάμερας',
  afficherCamera: 'Εμφάνιση κάμερας',
  tailleEtFormeBulle: 'Μέγεθος και σχήμα φυσαλίδας',
  tailleBulle: 'Μέγεθος φυσαλίδας',
  reglagesCamera: 'Ρυθμίσεις κάμερας',
  fermerPanneauCamera: 'Κλείσιμο πάνελ κάμερας',
  forme: 'Σχήμα',
  filtre: 'Φίλτρο',
  arrierePlan: 'Φόντο',
  aucunArrierePlan: 'Χωρίς φόντο',
  flouLeger: 'Ελαφρύ θάμπωμα',
  flouFort: 'Έντονο θάμπωμα',
  fondGrisClair: 'Ανοιχτό γκρι φόντο',
  fondGris: 'Γκρι φόντο',
  fondNoir: 'Μαύρο φόντο',
  imageArrierePlan: 'Εικόνα φόντου…',
  preparationDetourage: 'Προετοιμασία αποκοπής φόντου…',
  arrierePlansIndisponibles:
    'Τα φόντα δεν είναι διαθέσιμα σε αυτόν τον υπολογιστή (απαιτείται επιτάχυνση γραφικών).',
  effetMiroir: 'Εφέ καθρέφτη',

  // CameraStage.tsx
  cameraSeule: 'Μόνο κάμερα',
  imageCamera: 'Εικόνα κάμερας',
  quitterPleinEcran: 'Έξοδος από πλήρη οθόνη',
  pleinEcran: 'Πλήρης οθόνη',

  // Controls.tsx
  controlesEnregistrement: 'Χειριστήρια εγγραφής',
  arreterEtTerminer: 'Διακοπή και ολοκλήρωση',
  reprendre: 'Συνέχιση',
  pause: 'Παύση',
  revenirEtRogner: 'Επιστροφή και περικοπή',
  dureeEnregistree: 'Διάρκεια εγγραφής',
  microMuetDetail:
    'Δεν καταγράφεται ήχος: ελέγξτε ότι το μικρόφωνο δεν είναι σε σίγαση ή αποσυνδεδεμένο.',
  microMuet: 'Σίγαση μικροφώνου;',
  ajouterRepere: 'Προσθήκη σημαδιού',
  ajouterRepereRaccourci: 'Προσθήκη σημαδιού ({keys})',
  repereAjoute: 'Προστέθηκε το σημάδι {number}',
  dessinerEcran: 'Σχεδίαση στην οθόνη',
  recommencer: 'Από την αρχή',
  annulerEtSupprimer: 'Ακύρωση και διαγραφή',

  // Draw.tsx
  dessinEcran: 'Σχεδίαση στην οθόνη',
  outilsDessin: 'Εργαλεία σχεδίασης',

  // Notes.tsx
  notes: 'Σημειώσεις',
  terminer: 'Τέλος',
  modifier: 'Επεξεργασία',
  fermerNotes: 'Κλείσιμο σημειώσεων',
  texteNotes: 'Κείμενο σημειώσεων',
  notesExemple:
    '# Εισαγωγή\nΓράψτε τις σημειώσεις σας εδώ. Μια γραμμή που αρχίζει με # γίνεται τίτλος.',
  aucuneNote: 'Δεν υπάρχουν σημειώσεις. Επιλέξτε «Επεξεργασία» για να τις γράψετε.',
  pauseDefilement: 'Παύση κύλισης',
  lancerDefilement: 'Έναρξη κύλισης',
  vitesse: 'Ταχύτητα',
  vitesseDefilement: 'Ταχύτητα κύλισης',

  // Ready.tsx
  videoPrete: 'Το βίντεό σας είναι έτοιμο',
  enregistreeLocalement: 'Αποθηκεύτηκε σε αυτόν τον υπολογιστή, σε μορφή MP4.',
  afficherDansDossier: 'Εμφάνιση στον φάκελο',
  ouvrirVideo: 'Άνοιγμα βίντεο',
  partager: 'Κοινοποίηση',
  refaireEnregistrement: 'Νέα εγγραφή',
  finalisation: 'Ολοκλήρωση του βίντεο…',
  conversionLocale: 'Μετατροπή σε MP4 σε αυτόν τον υπολογιστή.',
  conversionVideo: 'Μετατροπή βίντεο',

  // RecordZone.tsx
  choisirZone: 'Επιλογή περιοχής για εγγραφή',
  zoneConsigne: 'Σύρετε για να επιλέξετε την περιοχή εγγραφής',

  // Studio.tsx
  fondStudio: 'Φόντο στούντιο',
  choisirFenetre: 'Επιλογή παραθύρου για εγγραφή',
  choisirFenetreNommee: 'Επιλογή «{name}»',
  enregistrerFenetreNommee: 'Εγγραφή παραθύρου «{name}»',
  fenetresOuvertes: 'Ανοιχτά παράθυρα',
  rechercheFenetres: 'Αναζήτηση παραθύρων…',
  fenetreConsigne: 'Περάστε τον δείκτη πάνω από ένα παράθυρο και κάντε κλικ για να το εγγράψετε',
  fenetreChoisie: 'Επιλεγμένο παράθυρο',

  // Trim.tsx
  secondesRognees: 'Περικόπηκαν {seconds} δευτ.',
  retablir: 'Επαναφορά',
  reprendreEnregistrement: 'Συνέχιση εγγραφής',
  rognerFin: 'Περικοπή του τέλους της εγγραφής',
  dureeARogner: 'Διάρκεια περικοπής',
  quitter: 'Έξοδος',
  rognerResume: 'θα περικοπούν · ανακτήσιμα μέχρι το τέλος της εγγραφής',
  rogner: 'Περικοπή',
} satisfies Catalog['enregistreur']
