/** Textes du processus principal (src/main) : menus, dialogues natifs, erreurs. */
export default {
  // main/index.ts — icône de la barre des menus / zone de notification
  infoBulleEnregistrement: 'Sargo Clip — enregistrement en cours',
  menuNouvelEnregistrement: 'Nouvel enregistrement',
  menuCapture: 'Capture d’écran',
  menuBibliotheque: 'Bibliothèque',
  menuQuitter: 'Quitter Sargo Clip',

  // main/index.ts — erreurs de capture et d'enregistrement
  captureEcranImpossible: 'Capture de l’écran impossible.',
  fenetreSansNom: 'Fenêtre',
  choisirZone: 'Choisissez la zone à enregistrer.',
  aucunEcran: 'Aucun écran à enregistrer.',
  choisirFenetre: 'Choisissez la fenêtre à enregistrer.',
  expediteurInconnu: 'Expéditeur inconnu.',
  operationInconnue: 'Opération inconnue.',
  erreurInterne: 'Une erreur est survenue. Réessayez dans un instant.',
  formatInconnu: 'Format inconnu.',

  // main/index.ts — dialogues d'ouverture et d'enregistrement de fichiers
  choisirImageFond: 'Choisir une image de fond',
  filtreImages: 'Images',
  telechargerCapture: 'Télécharger la capture',
  nomCaptureDefaut: 'Capture',
  filtreImagePng: 'Image PNG',
  importerVideo: 'Importer une vidéo',
  filtreVideos: 'Vidéos',
  exporterVideo: 'Exporter la vidéo',
  exporterGif: 'Exporter (image animée)',
  exporterAudio: 'Exporter (audio)',
  filtreVideo: 'Vidéo',
  filtreImageAnimee: 'Image animée',
  filtreAudio: 'Audio',
  choisirDossierPartage: 'Choisir un dossier de partage',
  choisirDossierPartageMessage:
    'Choisissez un dossier synchronisé (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Sous-titres',
  exporterSousTitres: 'Exporter les sous-titres',
  filtreSousTitres: 'Sous-titres SubRip',

  // main/sources.ts — écrans et fenêtres proposés à l'enregistrement
  ecranIntegre: 'Écran intégré',
  ecranNumero: 'Écran {n}',
  sourcePleinEcran: 'Plein écran · {name}',
  sourceFenetre: 'Fenêtre · {name}',

  // main/library.ts — bibliothèque
  videoIntrouvable: 'Vidéo introuvable.',
  dossierIntrouvable: 'Dossier introuvable.',
  titreVide: 'Le titre ne peut pas être vide.',
  chapitresInvalides: 'Chapitres invalides.',
  tagsInvalides: 'Tags invalides.',
  placerDansCorbeille: 'Placez d’abord la vidéo dans la corbeille.',
  copieDe: 'Copie de {title}',
  nomDossierVide: 'Donnez un nom au dossier.',
  nomDossierTropLong: 'Nom trop long ({max} caractères au plus).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Cette capture n’existe plus.',
  identifiantInvalide: 'Identifiant invalide.',
  texteInvalide: 'Texte invalide.',

  // main/updates.ts — mises à jour
  majServeurInjoignable:
    'Impossible de joindre le serveur des mises à jour. Vérifiez la connexion.',
  majEchec: 'La recherche de mise à jour a échoué.',

  // main/transcription.ts — transcription
  transcriptionAnnulee: 'Transcription annulée.',
  modeleOccupe: 'Attendez la fin de la transcription en cours avant de supprimer le modèle.',
  modeleAbsent: 'Téléchargez d’abord le modèle de transcription.',
  transcriptionEchouee: 'La transcription a échoué.',
  telechargementModeleImpossible:
    'Téléchargement impossible. Vérifiez votre connexion à Internet puis réessayez.',

  // main/whisper/model.ts — téléchargement du modèle
  modeleErreurHttp: 'Téléchargement impossible (erreur {status}).',
  modeleReponseVide: 'Téléchargement impossible (réponse vide).',
  modeleFichierInattendu: 'Fichier du modèle inattendu.',
  modeleInterrompu: 'Téléchargement interrompu. Réessayez.',
  modeleAltere: 'Le fichier {file} du modèle est altéré. Réessayez.',

  // main/whisper/engine.ts — processus de transcription
  moteurArrete: 'Le moteur de transcription s’est arrêté.',
  transcriptionEchoueeDetail: 'La transcription a échoué : {detail}',

  // main/ffmpeg.ts, media-tools.ts — conversions
  ffmpegIndisponible: 'ffmpeg n’est pas disponible pour cette plateforme.',
  ffmpegEchec: 'ffmpeg a échoué (code {code}) : {detail}',
  miniatureImpossible: 'Miniature impossible : {detail}',
  pasDeSon: 'Cette vidéo n’a pas de son.',
  extractionSonImpossible: 'Extraction du son impossible : {detail}',

  // main/share.ts, media-api.ts — partage et sous-titres
  dimensionsIllisibles: 'Dimensions de la vidéo illisibles.',
  pasDeSousTitres: 'Cette vidéo n’a pas encore de sous-titres.',
  policeIntrouvable: 'Police des sous-titres introuvable.',
  sousTitresInvalides: 'Sous-titres invalides.',

  // main/montage.ts — montage
  montageInvalide: 'Montage invalide.',
  garderUnClip: 'Gardez au moins un clip.',
  tropDeClips: 'Trop de clips.',
  clipInvalide: 'Clip invalide.',
  choisirAutreVideo: 'Choisissez une autre vidéo.',
  montageEnCours: 'Montage déjà en cours.',
  montageVide: 'Le montage est vide.',
  clipIntrouvable: 'Un clip du montage est introuvable.',
  montageEchec: 'Le montage a échoué : {detail}',

  // main/recorder-controller.ts — fin d'enregistrement
  conversionEchouee: 'La conversion de la vidéo a échoué.',
  conversionEchoueeDetail: 'La conversion de la vidéo a échoué. {detail}',
  enregistrementInacheve: 'L’enregistrement ne s’est pas terminé correctement.',
}
