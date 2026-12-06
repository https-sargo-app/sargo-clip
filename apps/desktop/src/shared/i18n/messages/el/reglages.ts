import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Ρυθμίσεις',
  ongletGeneral: 'Γενικά',
  ongletEnregistrement: 'Εγγραφή',
  ongletSousTitres: 'Υπότιτλοι',
  ongletDonnees: 'Δεδομένα',
  ongletAPropos: 'Πληροφορίες',
  enregistrer: 'Αποθήκευση',
  annuler: 'Ακύρωση',
  supprimer: 'Διαγραφή',
  modificationsEnregistrees: 'Οι αλλαγές αποθηκεύτηκαν',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Γλώσσα',
  langueOrdinateur: 'Γλώσσα του υπολογιστή',
  langueRedemarrage: 'Η νέα γλώσσα εφαρμόζεται μετά την επανεκκίνηση του Sargo Clip.',
  redemarrerMaintenant: 'Επανεκκίνηση τώρα',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Φάκελος κοινοποίησης',
  partageLead:
    'Συγχρονισμένος φάκελος (OneDrive, Google Drive, Dropbox, iCloud…) όπου το «Αποστολή στον φάκελο κοινοποίησης» αντιγράφει τα βίντεό σας.',
  aucunDossier: 'Δεν επιλέχθηκε φάκελος.',
  changerDossier: 'Αλλαγή φακέλου…',
  choisirDossier: 'Επιλογή φακέλου…',
  retirer: 'Αφαίρεση',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Ενημερώσεις',
  majLead: 'Οι νέες εκδόσεις δημοσιεύονται στη σελίδα GitHub του έργου.',
  majAuDemarrage: 'Έλεγχος κατά την εκκίνηση',
  majAuDemarrageAide: 'Ζητείται μόνο ο αριθμός της τελευταίας έκδοσης· δεν αποστέλλονται δεδομένα.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Εγγραφή',
  recLead: 'Ρυθμίσεις που εφαρμόζονται σε κάθε νέα εγγραφή.',
  qualiteVideo: 'Ποιότητα βίντεο',
  qualiteAuto: 'Αυτόματη',
  qualiteAide:
    'Αυτόματη: η ανάλυση της οθόνης, έως 1440p. Η ανάλυση 4K δημιουργεί μεγαλύτερα αρχεία.',
  compteARebours: 'Αντίστροφη μέτρηση',
  compteAReboursAide: 'Τρία δευτερόλεπτα πριν από την έναρξη',
  inverserCamera: 'Αντιστροφή κάμερας',
  inverserCameraAide: 'Εφέ καθρέφτη στη φυσαλίδα',
  sonOrdinateur: 'Ήχος υπολογιστή',
  sonOrdinateurAide: 'Εγγράφεται μαζί με το μικρόφωνο (βίντεο, μουσική, ειδοποιήσεις)',
  surlignerClics: 'Επισήμανση κλικ',
  surlignerClicsAideMac:
    'Στη λειτουργία Οθόνη ή Περιοχή. Το macOS ζητά την άδεια «Παρακολούθηση εισόδου».',
  surlignerClicsAide: 'Στη λειτουργία Οθόνη ή Περιοχή: ένας κόκκινος κύκλος σε κάθε κλικ',
  zoomClics: 'Ζουμ στα κλικ',
  zoomClicsAide: 'Στη λειτουργία Οθόνη ή Περιοχή: σας προτείνονται ζουμ στο μοντάζ',
  masquerIcones: 'Απόκρυψη εικονιδίων επιφάνειας εργασίας',
  masquerIconesAide: 'Κατά την εγγραφή· επανεμφανίζονται με τη διακοπή',
  raccourcisTitre: 'Συντομεύσεις πληκτρολογίου',
  raccourciDemarrer: 'Έναρξη / διακοπή',
  raccourciRepere: 'Προσθήκη σημαδιού (κατά την εγγραφή)',
  raccourciCapture: 'Στιγμιότυπο οθόνης',
  raccourciRechercher: 'Αναζήτηση',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Υπότιτλοι',
  sousTitresLead: 'Μεταγραφή σε αυτόν τον υπολογιστή, χωρίς αποστολή του ήχου.',
  genererAuto: 'Αυτόματη δημιουργία',
  genererAutoAide: 'Μόλις τελειώσει η εγγραφή, εφόσον έχει εγκατασταθεί το μοντέλο',
  langueParlee: 'Ομιλούμενη γλώσσα',
  detecter: 'Εντοπισμός',
  langueFr: 'Γαλλικά',
  langueEn: 'Αγγλικά',
  langueEs: 'Ισπανικά',
  langueDe: 'Γερμανικά',
  langueIt: 'Ιταλικά',
  languePt: 'Πορτογαλικά',
  langueNl: 'Ολλανδικά',
  langueAr: 'Αραβικά',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Το μοντέλο μεταγραφής διαγράφηκε',
  modeleTitre: 'Μοντέλο μεταγραφής',
  modeleLead: 'Whisper: λήψη μία φορά, μετά χρήση εκτός σύνδεσης.',
  modeleTelechargement: 'Λήψη: {received} από {total}',
  modeleProgression: 'Λήψη μοντέλου',
  annulerTelechargement: 'Ακύρωση λήψης',
  modeleInstalle: 'Εγκατεστημένο · {size}',
  supprimerModele: 'Διαγραφή μοντέλου…',
  modeleNonInstalle: 'Μη εγκατεστημένο · λήψη {size}',
  telechargerModele: 'Λήψη μοντέλου',
  supprimerModeleTitre: 'Διαγραφή του μοντέλου μεταγραφής;',
  supprimerModeleTexte:
    'Οι υπότιτλοι που έχουν ήδη δημιουργηθεί διατηρούνται. Για να μεταγράψετε νέα βίντεο, θα χρειαστεί νέα λήψη του μοντέλου ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Αποθηκευτικός χώρος',
  stockageLead: 'Τα βίντεό σας μένουν σε αυτόν τον υπολογιστή.',
  stockageUtilise: {
    one: 'Σε χρήση: {size} · {count} βίντεο',
    other: 'Σε χρήση: {size} · {count} βίντεο',
  },
  ouvrirDossier: 'Άνοιγμα φακέλου',
  conservationTitre: 'Διατήρηση',
  conservationLead:
    'Τα αρχειοθετημένα βίντεο μεταφέρονται στον κάδο μετά από αυτό το διάστημα και διαγράφονται 30 ημέρες αργότερα.',
  conservationLabel: 'Διατήρηση αρχειοθετημένων βίντεο',
  conservation6Mois: '6 μήνες',
  conservation1An: '1 έτος',
  conservation2Ans: '2 έτη',
  conservationJamais: 'Ποτέ',

  // screens/reglages/Reglages.tsx — About
  version: 'Έκδοση {version}',
  licenceTexte:
    'Ελεύθερη και δωρεάν εφαρμογή, που δημοσιεύεται από τη Sargo Digital με την άδεια Apache 2.0.',
  redemarrerInstaller: 'Επανεκκίνηση και εγκατάσταση',
  ouvrirPageProjet: 'Άνοιγμα σελίδας έργου',
  rechercherMaj: 'Έλεγχος για ενημερώσεις',
  licencesTitre: 'Άδειες και πηγαίος κώδικας',
  licencesLead:
    'Το Sargo Clip βασίζεται σε ελεύθερο λογισμικό, όπως το Electron, το FFmpeg (άδεια GPL) και το ONNX Runtime. Ο πηγαίος κώδικας της εφαρμογής και του FFmpeg είναι διαθέσιμος.',
  voirLicences: 'Προβολή αδειών',
  codeSource: 'Πηγαίος κώδικας',
  confidentialiteTitre: 'Απόρρητο',
  confidentialiteLead:
    'Χωρίς λογαριασμό, χωρίς στατιστικά χρήσης. Τα βίντεο, οι μεταγραφές και οι ρυθμίσεις σας μένουν σε αυτόν τον υπολογιστή. Το διαδίκτυο χρησιμοποιείται μόνο για τη λήψη του μοντέλου μεταγραφής (εφόσον το αποδεχτείτε) και για τον έλεγχο ενημερώσεων (μπορεί να απενεργοποιηθεί).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Δεν έχει γίνει έλεγχος για ενημερώσεις από την εκκίνηση.',
  majEtatRecherche: 'Αναζήτηση νέας έκδοσης…',
  majEtatAJour: 'Έχετε την τελευταία έκδοση.',
  majEtatDisponible: 'Η έκδοση {version} είναι διαθέσιμη, γίνεται λήψη…',
  majEtatTelechargement: 'Λήψη της έκδοσης {version}: {percent}%',
  majEtatPrete: 'Η έκδοση {version} είναι έτοιμη. Κάντε επανεκκίνηση για να την εγκαταστήσετε.',
  majEtatNonPrisEnCharge:
    'Οι αυτόματες ενημερώσεις είναι διαθέσιμες στην εγκατεστημένη εφαρμογή. Οι νέες εκδόσεις λαμβάνονται από τη σελίδα του έργου.',
} satisfies Catalog['reglages']
