import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Επιλογή «{title}»',
  actions: 'Ενέργειες',
  actionsPour: 'Ενέργειες για «{title}»',
  partager: 'Κοινοποίηση…',
  renommer: 'Μετονομασία',
  deplacerVers: 'Μετακίνηση σε…',
  dupliquer: 'Διπλότυπο',
  afficherDansDossier: 'Εμφάνιση στον φάκελο',
  desarchiver: 'Κατάργηση αρχειοθέτησης',
  archiver: 'Αρχειοθέτηση',
  supprimer: 'Διαγραφή',

  // toast.tsx
  annulerToast: 'Αναίρεση',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Ακύρωση',

  // captions.ts
  styleClassique: 'Κλασικό',
  styleContour: 'Περίγραμμα',
  styleMotAMot: 'Λέξη προς λέξη',
  styleReseaux: 'Δίκτυα',
  styleMinimal: 'Λιτό',
  styleBandeau: 'Λωρίδα',
  positionHaut: 'Πάνω',
  positionMilieu: 'Μέση',
  positionBas: 'Κάτω',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Δεν υπάρχουν ακόμη υπότιτλοι',
  transcriptionLocale:
    'Η μεταγραφή γίνεται στον υπολογιστή σας. Στη συνέχεια μπορείτε να διορθώσετε κάθε γραμμή και να την εξαγάγετε σε .srt.',
  transcription: 'Μεταγραφή',
  enAttenteModele: 'Αναμονή για το μοντέλο…',
  enAttente: 'Σε αναμονή…',
  transcriptionPourcentage: 'Μεταγραφή… {percent}%',
  genererSousTitres: 'Δημιουργία υποτίτλων',

  // ModelDialog.tsx
  transcriptionActivee: 'Η μεταγραφή ενεργοποιήθηκε',
  activerTranscription: 'Ενεργοποίηση μεταγραφής',
  activerTranscriptionDescription:
    'Οι υπότιτλοι δημιουργούνται στον υπολογιστή σας. Τα βίντεό σας δεν αποστέλλονται ποτέ στο διαδίκτυο.',
  continuerArrierePlan: 'Συνέχεια στο παρασκήνιο',
  annulerTelechargement: 'Ακύρωση λήψης',
  plusTard: 'Αργότερα',
  telechargerTaille: 'Λήψη ({size})',
  modeleUneFois:
    'Το μοντέλο αναγνώρισης ομιλίας Whisper (OpenAI, ανοιχτού κώδικα) λαμβάνεται μία φορά και μετά όλα λειτουργούν εκτός σύνδεσης.',
  modeleLangue: 'Αυτόματος εντοπισμός γλώσσας· οι υπότιτλοι επεξεργάζονται και εξάγονται σε .srt.',
  modeleDuree: 'Ένα βίντεο 5 λεπτών μεταγράφεται σε λίγα λεπτά, ανάλογα με τον υπολογιστή σας.',
  telechargementModele: 'Λήψη μοντέλου',
  telechargementAvancement: 'Λήψη… {received} από {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Το βίντεο αρχειοθετήθηκε', other: 'Αρχειοθετήθηκαν {count} βίντεο' },
  videosDesarchivees: {
    one: 'Καταργήθηκε η αρχειοθέτηση του βίντεο',
    other: 'Καταργήθηκε η αρχειοθέτηση {count} βίντεο',
  },
  videosSupprimees: { one: 'Το βίντεο διαγράφηκε', other: 'Διαγράφηκαν {count} βίντεο' },
  videoRenommee: 'Το βίντεο μετονομάστηκε',
  videoDupliquee: 'Δημιουργήθηκε διπλότυπο του βίντεο',
  fermer: 'Κλείσιμο',
  enregistrer: 'Αποθήκευση',
  renommerVideo: 'Μετονομασία βίντεο',
  titre: 'Τίτλος',
  deplacerVersDossier: 'Μετακίνηση σε φάκελο',
  nbVideosADeplacer: { one: '{count} βίντεο', other: '{count} βίντεο' },
  deplaceVers: 'Μετακινήθηκε στο «{name}»',
  retireDuDossier: 'Αφαιρέθηκε από τον φάκελο',
  deplacer: 'Μετακίνηση',
  dossier: 'Φάκελος',
  aucunDossier: 'Κανένας φάκελος',
  creerDossierDabord: 'Δημιουργήστε πρώτα έναν φάκελο με το «Νέος φάκελος».',
  supprimerVideo: 'Διαγραφή «{title}»;',
  supprimerVideos: { one: 'Διαγραφή {count} βίντεο;', other: 'Διαγραφή {count} βίντεο;' },
  supprimerDescription: 'Το βίντεο μένει 30 ημέρες στον κάδο πριν από την οριστική διαγραφή.',
  nouveauDossier: 'Νέος φάκελος',
  nomDossier: 'Όνομα φακέλου',
  creer: 'Δημιουργία',
  dossierCree: 'Ο φάκελος δημιουργήθηκε',
} satisfies Catalog['composants']
