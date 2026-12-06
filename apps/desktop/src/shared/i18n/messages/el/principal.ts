import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — εγγραφή σε εξέλιξη',
  menuNouvelEnregistrement: 'Νέα εγγραφή',
  menuCapture: 'Στιγμιότυπο οθόνης',
  menuBibliotheque: 'Βιβλιοθήκη',
  menuQuitter: 'Έξοδος από το Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Αδυναμία λήψης στιγμιότυπου οθόνης.',
  fenetreSansNom: 'Παράθυρο',
  choisirZone: 'Επιλέξτε την περιοχή για εγγραφή.',
  aucunEcran: 'Δεν υπάρχει οθόνη για εγγραφή.',
  choisirFenetre: 'Επιλέξτε το παράθυρο για εγγραφή.',
  expediteurInconnu: 'Άγνωστος αποστολέας.',
  operationInconnue: 'Άγνωστη λειτουργία.',
  erreurInterne: 'Παρουσιάστηκε σφάλμα. Δοκιμάστε ξανά σε λίγο.',
  formatInconnu: 'Άγνωστη μορφή.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Επιλογή εικόνας φόντου',
  filtreImages: 'Εικόνες',
  telechargerCapture: 'Λήψη στιγμιότυπου',
  nomCaptureDefaut: 'Στιγμιότυπο',
  filtreImagePng: 'Εικόνα PNG',
  importerVideo: 'Εισαγωγή βίντεο',
  filtreVideos: 'Βίντεο',
  exporterVideo: 'Εξαγωγή βίντεο',
  exporterGif: 'Εξαγωγή (κινούμενη εικόνα)',
  exporterAudio: 'Εξαγωγή (ήχος)',
  filtreVideo: 'Βίντεο',
  filtreImageAnimee: 'Κινούμενη εικόνα',
  filtreAudio: 'Ήχος',
  choisirDossierPartage: 'Επιλογή φακέλου κοινοποίησης',
  choisirDossierPartageMessage:
    'Επιλέξτε έναν συγχρονισμένο φάκελο (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Υπότιτλοι',
  exporterSousTitres: 'Εξαγωγή υποτίτλων',
  filtreSousTitres: 'Υπότιτλοι SubRip',

  // main/sources.ts
  ecranIntegre: 'Ενσωματωμένη οθόνη',
  ecranNumero: 'Οθόνη {n}',
  sourcePleinEcran: 'Πλήρης οθόνη · {name}',
  sourceFenetre: 'Παράθυρο · {name}',

  // main/library.ts
  videoIntrouvable: 'Το βίντεο δεν βρέθηκε.',
  dossierIntrouvable: 'Ο φάκελος δεν βρέθηκε.',
  titreVide: 'Ο τίτλος δεν μπορεί να είναι κενός.',
  chapitresInvalides: 'Μη έγκυρα κεφάλαια.',
  tagsInvalides: 'Μη έγκυρες ετικέτες.',
  placerDansCorbeille: 'Μεταφέρετε πρώτα το βίντεο στον κάδο.',
  copieDe: 'Αντίγραφο: {title}',
  nomDossierVide: 'Δώστε ένα όνομα στον φάκελο.',
  nomDossierTropLong: 'Το όνομα είναι πολύ μεγάλο (έως {max} χαρακτήρες).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Αυτό το στιγμιότυπο δεν υπάρχει πλέον.',
  identifiantInvalide: 'Μη έγκυρο αναγνωριστικό.',
  texteInvalide: 'Μη έγκυρο κείμενο.',

  // main/updates.ts
  majServeurInjoignable:
    'Δεν είναι δυνατή η σύνδεση με τον διακομιστή ενημερώσεων. Ελέγξτε τη σύνδεση.',
  majEchec: 'Ο έλεγχος για ενημερώσεις απέτυχε.',

  // main/transcription.ts
  transcriptionAnnulee: 'Η μεταγραφή ακυρώθηκε.',
  modeleOccupe: 'Περιμένετε να ολοκληρωθεί η τρέχουσα μεταγραφή πριν διαγράψετε το μοντέλο.',
  modeleAbsent: 'Κάντε πρώτα λήψη του μοντέλου μεταγραφής.',
  transcriptionEchouee: 'Η μεταγραφή απέτυχε.',
  telechargementModeleImpossible:
    'Η λήψη απέτυχε. Ελέγξτε τη σύνδεσή σας στο διαδίκτυο και δοκιμάστε ξανά.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Η λήψη απέτυχε (σφάλμα {status}).',
  modeleReponseVide: 'Η λήψη απέτυχε (κενή απόκριση).',
  modeleFichierInattendu: 'Μη αναμενόμενο αρχείο μοντέλου.',
  modeleInterrompu: 'Η λήψη διακόπηκε. Δοκιμάστε ξανά.',
  modeleAltere: 'Το αρχείο {file} του μοντέλου είναι κατεστραμμένο. Δοκιμάστε ξανά.',

  // main/whisper/engine.ts
  moteurArrete: 'Η μηχανή μεταγραφής σταμάτησε.',
  transcriptionEchoueeDetail: 'Η μεταγραφή απέτυχε: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'Το ffmpeg δεν είναι διαθέσιμο για αυτή την πλατφόρμα.',
  ffmpegEchec: 'Το ffmpeg απέτυχε (κωδικός {code}): {detail}',
  miniatureImpossible: 'Αδυναμία δημιουργίας μικρογραφίας: {detail}',
  pasDeSon: 'Αυτό το βίντεο δεν έχει ήχο.',
  extractionSonImpossible: 'Αδυναμία εξαγωγής ήχου: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Δεν είναι δυνατή η ανάγνωση των διαστάσεων του βίντεο.',
  pasDeSousTitres: 'Αυτό το βίντεο δεν έχει ακόμη υπότιτλους.',
  policeIntrouvable: 'Η γραμματοσειρά των υποτίτλων δεν βρέθηκε.',
  sousTitresInvalides: 'Μη έγκυροι υπότιτλοι.',

  // main/montage.ts
  montageInvalide: 'Μη έγκυρο μοντάζ.',
  garderUnClip: 'Κρατήστε τουλάχιστον ένα κλιπ.',
  tropDeClips: 'Πάρα πολλά κλιπ.',
  clipInvalide: 'Μη έγκυρο κλιπ.',
  choisirAutreVideo: 'Επιλέξτε άλλο βίντεο.',
  montageEnCours: 'Ένα μοντάζ βρίσκεται ήδη σε εξέλιξη.',
  montageVide: 'Το μοντάζ είναι κενό.',
  clipIntrouvable: 'Ένα κλιπ του μοντάζ δεν βρέθηκε.',
  montageEchec: 'Το μοντάζ απέτυχε: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Η μετατροπή του βίντεο απέτυχε.',
  conversionEchoueeDetail: 'Η μετατροπή του βίντεο απέτυχε. {detail}',
  enregistrementInacheve: 'Η εγγραφή δεν ολοκληρώθηκε σωστά.',
} satisfies Catalog['principal']
