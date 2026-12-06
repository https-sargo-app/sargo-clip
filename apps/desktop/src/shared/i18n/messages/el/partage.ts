import type { Catalog } from '../../types'

export default {
  // ShareDialog.tsx — formats and framing
  formatVideo: 'Βίντεο',
  formatVerticale: 'Κατακόρυφο 9:16',
  formatCarree: 'Τετράγωνο',
  formatGif: 'GIF',
  formatAudio: 'Ήχος',
  cadrageCentre: 'Κέντρο',
  cadrageGauche: 'Αριστερά',
  cadrageDroite: 'Δεξιά',
  cadrageImageEntiere: 'Ολόκληρη εικόνα',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Δεν ήταν δυνατή η προετοιμασία του αρχείου. {message}',
  partageEchoue: 'Η κοινοποίηση απέτυχε.',
  copieDansDossier:
    'Αντιγράφηκε στο «{folder}»: αντιγράψτε τον σύνδεσμο από την υπηρεσία αποθήκευσής σας.',
  videoCopiee: 'Το βίντεο αντιγράφηκε: επικολλήστε το σε ένα email ή μια συνομιλία.',
  gifCopie: 'Το GIF αντιγράφηκε: επικολλήστε το σε ένα email ή μια συνομιλία.',
  audioCopie: 'Το αρχείο ήχου αντιγράφηκε: επικολλήστε το σε ένα email ή μια συνομιλία.',
  videoExportee: 'Το βίντεο εξήχθη στο «{folder}»',
  gifExporte: 'Το GIF εξήχθη στο «{folder}»',
  audioExporte: 'Το αρχείο ήχου εξήχθη στο «{folder}»',

  // ShareDialog.tsx — dialog
  titre: 'Κοινοποίηση βίντεο',
  fermer: 'Κλείσιμο',
  glisserVers: 'Σύρετε σε ένα email ή μια συνομιλία',
  glisserMiniature: 'Σύρετε τη μικρογραφία σε ένα email ή μια συνομιλία.',
  format: 'Μορφή',
  qualite: 'Ποιότητα',
  qualiteOriginale: 'Αρχική',
  qualiteOriginaleTaille: 'Αρχική · {size}',
  qualiteOptimisee: 'Βελτιστοποιημένη · 720p',
  qualiteOptimiseeTaille: 'Βελτιστοποιημένη · 720p · {size}',
  aideOptimisee: '«Βελτιστοποιημένη»: ελαφρύτερη έκδοση 720p, για email και εφαρμογές μηνυμάτων.',
  cadrage: 'Καδράρισμα',
  aideVerticaleEntiere: 'Για ιστορίες και σύντομα βίντεο: ολόκληρη η εικόνα, σε θαμπό φόντο.',
  aideVerticaleRecadree:
    'Για ιστορίες και σύντομα βίντεο: η εικόνα περικόπτεται, επιλέξτε το τμήμα που θα μείνει.',
  aideCarreeEntiere: 'Για ροές ειδήσεων: ολόκληρη η εικόνα, σε θαμπό φόντο.',
  aideCarreeRecadree: 'Για ροές ειδήσεων: η εικόνα περικόπτεται, επιλέξτε το τμήμα που θα μείνει.',
  aideGif:
    'Απόσπασμα {seconds} δευτ. από το {position} (θέση αναπαραγωγής), χωρίς ήχο. Για εισαγωγή σε email ή αίτημα υποστήριξης.',
  pasDeSon: 'Αυτό το βίντεο δεν έχει ήχο.',
  sonSeul: 'Μόνο ο ήχος, σε μορφή M4A (AAC).',
  sousTitresIncrustes: 'Ενσωματωμένοι υπότιτλοι',
  sousTitresIncrustesAide: 'Με το στυλ της οθόνης «Υπότιτλοι», πάντα ορατοί.',
  mention: 'Η ένδειξη «{credit}» προστίθεται στο κοινοποιημένο αρχείο.',
  preparationVideo: 'Προετοιμασία βίντεο',
  preparationGif: 'Προετοιμασία GIF',
  preparationAudio: 'Προετοιμασία ήχου',
  preparationVideoPourcentage: 'Προετοιμασία βίντεο… {percent}%',
  preparationGifPourcentage: 'Προετοιμασία GIF… {percent}%',
  preparationAudioPourcentage: 'Προετοιμασία ήχου… {percent}%',
  tropLourde:
    'Πολύ μεγάλο για τα περισσότερα email (όριο περίπου 25 MB). Επιλέξτε «Βελτιστοποιημένη» ή χρησιμοποιήστε τον φάκελο κοινοποίησης.',
  depasseLimite:
    'Το αρχείο υπερβαίνει τα 25 MB: προτιμήστε τον φάκελο κοινοποίησης για να λάβετε σύνδεσμο.',

  // ShareDialog.tsx — actions
  copierVideo: 'Αντιγραφή βίντεο',
  copierGif: 'Αντιγραφή GIF',
  copierAudio: 'Αντιγραφή ήχου',
  copierVideoAide: 'Και επικολλήστε το σε email ή εφαρμογή μηνυμάτων',
  copierGifAide: 'Και επικολλήστε το σε email ή εφαρμογή μηνυμάτων',
  copierAudioAide: 'Και επικολλήστε το σε email ή εφαρμογή μηνυμάτων',
  partager: 'Κοινοποίηση…',
  partagerAide: 'AirDrop, Mail, Μηνύματα και οι άλλες εφαρμογές σας',
  afficherDansDossier: 'Εμφάνιση στον φάκελο',
  afficherDansDossierAide: 'Για να το επισυνάψετε ή να το σύρετε από τη διαχείριση αρχείων',
  exporter: 'Εξαγωγή…',
  exporterAide: 'Αποθήκευση αντιγράφου όπου θέλετε',
  envoyerDossierPartage: 'Αποστολή στον φάκελο κοινοποίησης',
  envoyerDossierPartageAide: '{folder} · μετά αντιγράψτε τον σύνδεσμο από την υπηρεσία σας',
  choisirDossierPartage: 'Επιλογή φακέλου κοινοποίησης…',
  choisirDossierPartageAide:
    'Ένας συγχρονισμένος φάκελος (OneDrive, Google Drive, Dropbox, iCloud) για να λάβετε σύνδεσμο',
  changerDossier: 'Αλλαγή φακέλου',
} satisfies Catalog['partage']
