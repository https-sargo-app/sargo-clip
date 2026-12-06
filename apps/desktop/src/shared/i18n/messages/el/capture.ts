import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} στιγμιότυπο', other: '{count} στιγμιότυπα' },
  nbAnnotations: { one: '{count} σχολιασμός', other: '{count} σχολιασμοί' },
  captureSupprimee: 'Το στιγμιότυπο μεταφέρθηκε στον κάδο',
  aucuneCapture: 'Κανένα στιγμιότυπο οθόνης',
  aucuneCaptureTexte:
    'Καταγράψτε μια περιοχή της οθόνης, σχολιάστε την και κοινοποιήστε την εικόνα με ένα κλικ.',
  prendreCapture: 'Λήψη στιγμιότυπου',
  ouRaccourci: 'ή {keys}',
  supprimerCapture: 'Διαγραφή «{title}»',
  supprimerCaptureTitre: 'Διαγραφή αυτού του στιγμιότυπου;',
  supprimerCaptureTexte:
    'Η εικόνα μεταφέρεται στον κάδο του υπολογιστή, μαζί με τους σχολιασμούς της.',
  annuler: 'Ακύρωση',
  supprimer: 'Διαγραφή',

  // screens/capture/Zone.tsx
  choisirZone: 'Επιλογή περιοχής για λήψη',
  glisserZone: 'Σύρετε για να επιλέξετε μια περιοχή',
  toutEcran: 'Ολόκληρη η οθόνη',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Πίσω στα στιγμιότυπα',
  imageCopiee: 'Η εικόνα αντιγράφηκε στο πρόχειρο',
  imageTelechargee: 'Η λήψη της εικόνας ολοκληρώθηκε',
  telechargementEchoue: 'Η λήψη απέτυχε.',
  echapRevenir: 'Esc για επιστροφή στον επεξεργαστή',
  quitter: 'Έξοδος',
  retourBibliotheque: 'Πίσω στη βιβλιοθήκη',
  enregistrementEnCours: 'Αποθήκευση…',
  enregistree: 'Αποθηκεύτηκε',
  afficherDossier: 'Εμφάνιση στον φάκελο',
  telechargerPng: 'Λήψη .png',
  copierImage: 'Αντιγραφή εικόνας',
  outilsAnnotation: 'Εργαλεία σχολιασμού',
  couleur: 'Χρώμα: {name}',
  annotations: 'Σχολιασμοί',
  aucuneAnnotation:
    'Επιλέξτε ένα εργαλείο αριστερά και σχεδιάστε πάνω στην εικόνα. Το θάμπωμα κρύβει τις ευαίσθητες πληροφορίες.',
  supprimerAnnotation: 'Διαγραφή σχολιασμού «{title}»',
  transformerVideo: 'Μετατροπή σε βίντεο',
  transformerVideoTexte:
    'Εξηγήστε φωναχτά αυτό το στιγμιότυπο: το Sargo Clip εμφανίζει την εικόνα σε πλήρη οθόνη και ανοίγει την εγγραφή.',
  commenterVideo: 'Σχολιασμός με βίντεο',
  nouvelleCapture: 'Νέο στιγμιότυπο',
  texteAnnotation: 'Κείμενο σχολιασμού',
  votreTexte: 'Το κείμενό σας',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Αδυναμία ανάγνωσης',
  canevasIndisponible: 'Ο καμβάς δεν είναι διαθέσιμος',
  exportImpossible: 'Αδυναμία εξαγωγής',
  bandeauInvitation: 'Κατεβάστε το δικό σας δωρεάν: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Δεν ήταν δυνατή η έναρξη της εγγραφής.',
  enregistrementInterrompu: 'Η εγγραφή διακόπηκε.',
} satisfies Catalog['capture']
