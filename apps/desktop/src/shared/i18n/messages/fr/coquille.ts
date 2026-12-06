/** Coquille de la fenêtre principale, formats et messages communs du renderer. */
export default {
  // screens/shell/Shell.tsx
  navigationPrincipale: 'Navigation principale',
  accueil: 'Accueil',
  maBibliotheque: 'Ma bibliothèque',
  aRegarderPlusTard: 'À regarder plus tard',
  historique: 'Historique',
  reglages: 'Réglages',
  miseAJourPrete: 'Mise à jour prête',
  version: 'Version {version}',
  redemarrer: 'Redémarrer',
  enregistrerVideo: 'Enregistrer une vidéo',
  rechercher: 'Rechercher des vidéos, dossiers et transcriptions',
  // format.ts — durées relatives et erreurs de getUserMedia
  aLInstant: 'à l’instant',
  erreurAutorisations:
    'Sargo Clip n’a pas accès à l’écran, à la caméra ou au micro. Vérifiez les autorisations.',
  erreurIntrouvable: 'La caméra ou le micro choisi est introuvable. Choisissez-en un autre.',
  erreurOccupe: 'La caméra ou le micro est déjà utilisé par une autre application.',
  erreurDemarrage: 'L’enregistrement n’a pas pu démarrer.',
  // api.ts
  erreurInconnue: 'Une erreur est survenue. Réessayez dans un instant.',
  // hooks/useMediaDevices.ts — périphérique sans nom (« Caméra 2 »)
  peripheriqueNumerote: '{nom} {numero}',
}
