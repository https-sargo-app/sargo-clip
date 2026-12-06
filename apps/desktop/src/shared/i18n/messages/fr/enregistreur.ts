/** Écran 2 — fenêtres de l’enregistrement (bulle, contrôles, dessin, notes, rognage…). */
export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Annuler',
  termine: 'Terminé',
  fermer: 'Fermer',
  camera: 'Caméra',
  apercuCamera: 'Aperçu de la caméra',
  niveauMicro: 'Niveau du micro',
  notesOrateur: 'Notes de l’orateur',
  couleurLibre: 'Couleur libre',
  aucuneCamera: 'Aucune caméra détectée',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Zones à flouter',
  flouChoisirZones: 'Choisir les zones à flouter',
  zoneFloutee: 'Zone floutée',
  retirerZoneFloutee: 'Retirer la zone floutée {number}',
  flouMaximum: { one: '{count} zone au plus', other: '{count} zones au plus' },
  flouConsigne: 'Faites glisser pour choisir les zones à flouter',
  toutEffacer: 'Tout effacer',

  // Bubble.tsx
  bulleTitre: 'Bulle caméra',
  afficherCamera: 'Afficher la caméra',
  tailleEtFormeBulle: 'Taille et forme de la bulle',
  tailleBulle: 'Taille de la bulle',
  reglagesCamera: 'Réglages de la caméra',
  fermerPanneauCamera: 'Fermer le panneau de la caméra',
  forme: 'Forme',
  filtre: 'Filtre',
  arrierePlan: 'Arrière-plan',
  aucunArrierePlan: 'Aucun arrière-plan',
  flouLeger: 'Flou léger',
  flouFort: 'Flou fort',
  fondGrisClair: 'Fond gris clair',
  fondGris: 'Fond gris',
  fondNoir: 'Fond noir',
  imageArrierePlan: 'Image d’arrière-plan…',
  preparationDetourage: 'Préparation du détourage…',
  arrierePlansIndisponibles:
    'Les arrière-plans ne sont pas disponibles sur cet ordinateur (accélération graphique requise).',
  effetMiroir: 'Effet miroir',

  // CameraStage.tsx
  cameraSeule: 'Caméra seule',
  imageCamera: 'Image de la caméra',
  quitterPleinEcran: 'Quitter le plein écran',
  pleinEcran: 'Plein écran',

  // Controls.tsx
  controlesEnregistrement: 'Contrôles d’enregistrement',
  arreterEtTerminer: 'Arrêter et terminer',
  reprendre: 'Reprendre',
  pause: 'Pause',
  revenirEtRogner: 'Revenir en arrière et rogner',
  dureeEnregistree: 'Durée enregistrée',
  microMuetDetail: 'Aucun son capté : vérifiez que le micro n’est pas coupé ou débranché.',
  microMuet: 'Micro muet ?',
  ajouterRepere: 'Ajouter un repère',
  ajouterRepereRaccourci: 'Ajouter un repère ({keys})',
  repereAjoute: 'Repère {number} ajouté',
  dessinerEcran: 'Dessiner à l’écran',
  recommencer: 'Recommencer',
  annulerEtSupprimer: 'Annuler et supprimer',

  // Draw.tsx
  dessinEcran: 'Dessin à l’écran',
  outilsDessin: 'Outils de dessin',

  // Notes.tsx
  notes: 'Notes',
  terminer: 'Terminer',
  modifier: 'Modifier',
  fermerNotes: 'Fermer les notes',
  texteNotes: 'Texte des notes',
  notesExemple:
    '# Introduction\nÉcrivez vos notes ici. Une ligne qui commence par # devient un titre.',
  aucuneNote: 'Aucune note. Choisissez « Modifier » pour les écrire.',
  pauseDefilement: 'Mettre le défilement en pause',
  lancerDefilement: 'Lancer le défilement',
  vitesse: 'Vitesse',
  vitesseDefilement: 'Vitesse du défilement',

  // Ready.tsx
  videoPrete: 'Votre vidéo est prête',
  enregistreeLocalement: 'Enregistrée sur cet ordinateur, au format MP4.',
  afficherDansDossier: 'Afficher dans le dossier',
  ouvrirVideo: 'Ouvrir la vidéo',
  partager: 'Partager',
  refaireEnregistrement: 'Refaire un enregistrement',
  finalisation: 'Finalisation de la vidéo…',
  conversionLocale: 'Conversion en MP4 sur cet ordinateur.',
  conversionVideo: 'Conversion de la vidéo',

  // RecordZone.tsx
  choisirZone: 'Choisir la zone à enregistrer',
  zoneConsigne: 'Faites glisser pour choisir la zone à enregistrer',

  // Studio.tsx
  fondStudio: 'Fond du studio',
  choisirFenetre: 'Choisir la fenêtre à enregistrer',
  choisirFenetreNommee: 'Choisir « {name} »',
  enregistrerFenetreNommee: 'Enregistrer la fenêtre « {name} »',
  fenetresOuvertes: 'Fenêtres ouvertes',
  rechercheFenetres: 'Recherche des fenêtres…',
  fenetreConsigne: 'Survolez une fenêtre, puis cliquez pour l’enregistrer',
  fenetreChoisie: 'Fenêtre choisie',

  // Trim.tsx
  secondesRognees: '{seconds} s rognées',
  retablir: 'Rétablir',
  reprendreEnregistrement: 'Reprendre l’enregistrement',
  rognerFin: 'Rogner la fin de l’enregistrement',
  dureeARogner: 'Durée à rogner',
  quitter: 'Quitter',
  rognerResume: 'seront rognées · récupérables jusqu’à la fin de l’enregistrement',
  rogner: 'Rogner',
}
