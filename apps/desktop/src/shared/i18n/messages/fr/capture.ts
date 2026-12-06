/** Captures d'écran (écran 13) et moteur de capture vidéo. */
export default {
  // screens/capture/Captures.tsx — onglet « Captures d'écran » de la bibliothèque
  nbCaptures: { one: '{count} capture', other: '{count} captures' },
  nbAnnotations: { one: '{count} annotation', other: '{count} annotations' },
  captureSupprimee: 'Capture envoyée à la corbeille',
  aucuneCapture: 'Aucune capture d’écran',
  aucuneCaptureTexte: 'Capturez une zone de l’écran, annotez-la et partagez l’image en un clic.',
  prendreCapture: 'Prendre une capture',
  ouRaccourci: 'ou {keys}',
  supprimerCapture: 'Supprimer « {title} »',
  supprimerCaptureTitre: 'Supprimer cette capture ?',
  supprimerCaptureTexte: 'L’image est envoyée à la corbeille de l’ordinateur, avec ses annotations.',
  annuler: 'Annuler',
  supprimer: 'Supprimer',

  // screens/capture/Zone.tsx — choix de la zone à capturer
  choisirZone: 'Choisir la zone à capturer',
  glisserZone: 'Faites glisser pour choisir une zone',
  toutEcran: 'Tout l’écran',

  // screens/capture/CaptureEditor.tsx — éditeur de capture
  retourCaptures: 'Retour aux captures',
  imageCopiee: 'Image copiée dans le presse-papiers',
  imageTelechargee: 'Image téléchargée',
  telechargementEchoue: 'Le téléchargement a échoué.',
  echapRevenir: 'Échap pour revenir à l’éditeur',
  quitter: 'Quitter',
  retourBibliotheque: 'Retour à la bibliothèque',
  enregistrementEnCours: 'Enregistrement…',
  enregistree: 'Enregistrée',
  afficherDossier: 'Afficher dans le dossier',
  telechargerPng: 'Télécharger .png',
  copierImage: 'Copier l’image',
  outilsAnnotation: 'Outils d’annotation',
  outilSelection: 'Sélection',
  outilFleche: 'Flèche',
  outilCadre: 'Cadre',
  outilTexte: 'Texte',
  outilNumero: 'Numéro',
  outilFlou: 'Flou',
  outilSurligner: 'Surligner',
  couleurRouge: 'Couleur rouge',
  couleurBleu: 'Couleur bleu',
  couleurJaune: 'Couleur jaune',
  couleurNoir: 'Couleur noir',
  annotations: 'Annotations',
  aucuneAnnotation:
    'Choisissez un outil à gauche, puis dessinez sur l’image. Le flou masque les informations sensibles.',
  supprimerAnnotation: 'Supprimer l’annotation « {title} »',
  transformerVideo: 'Transformer en vidéo',
  transformerVideoTexte:
    'Expliquez cette capture à voix haute : Sargo Clip affiche l’image en plein écran et ouvre l’enregistreur.',
  commenterVideo: 'Commenter en vidéo',
  nouvelleCapture: 'Nouvelle capture',
  texteAnnotation: 'Texte de l’annotation',
  votreTexte: 'Votre texte',

  // screens/capture/CaptureEditor.tsx — liste « Annotations » (titre et précision)
  annotFleche: 'Flèche',
  annotFlecheDetail: 'Flèche',
  annotCadre: 'Cadre',
  annotCadreDetail: 'Rectangle',
  annotSurlignage: 'Surlignage',
  annotSurlignageDetail: 'Surligneur',
  annotZoneMasquee: 'Zone masquée',
  annotZoneMasqueeDetail: 'Flou · illisible sur l’image exportée',
  annotTexteVide: 'Texte vide',
  annotTexteDetail: 'Texte',
  annotNumero: 'Numéro {n}',
  annotNumeroDetail: 'Numéro',

  // screens/capture/exportPng.ts et brandBand.ts — image exportée et bandeau de marque
  lectureImpossible: 'Lecture impossible',
  canevasIndisponible: 'Canevas indisponible',
  exportImpossible: 'Export impossible',
  bandeauCredit: 'Créé par Sargo Digital',
  bandeauInvitation: 'Téléchargez le vôtre gratuitement : {url}',

  // capture/engine.ts — moteur d'enregistrement
  enregistrementNonDemarre: 'L’enregistrement n’a pas pu démarrer.',
  enregistrementInterrompu: 'L’enregistrement a été interrompu.',
}
