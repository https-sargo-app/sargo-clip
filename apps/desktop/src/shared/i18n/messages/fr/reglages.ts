/** Écran 9 — Réglages. */
export default {
  // screens/reglages/Reglages.tsx — titre, onglets, boutons communs
  titre: 'Réglages',
  ongletGeneral: 'Général',
  ongletEnregistrement: 'Enregistrement',
  ongletSousTitres: 'Sous-titres',
  ongletDonnees: 'Données',
  ongletAPropos: 'À propos',
  enregistrer: 'Enregistrer',
  annuler: 'Annuler',
  supprimer: 'Supprimer',
  modificationsEnregistrees: 'Modifications enregistrées',

  // screens/reglages/Reglages.tsx — Général › Langue
  langue: 'Langue',
  langueOrdinateur: 'Langue de l’ordinateur',
  langueRedemarrage: 'La nouvelle langue s’applique au redémarrage de Sargo Clip.',
  redemarrerMaintenant: 'Redémarrer maintenant',

  // screens/reglages/Reglages.tsx — Général › Dossier de partage
  partageTitre: 'Dossier de partage',
  partageLead:
    'Dossier synchronisé (OneDrive, Google Drive, Dropbox, iCloud…) où « Envoyer vers mon dossier de partage » copie vos vidéos.',
  aucunDossier: 'Aucun dossier choisi.',
  changerDossier: 'Changer de dossier…',
  choisirDossier: 'Choisir un dossier…',
  retirer: 'Retirer',

  // screens/reglages/Reglages.tsx — Général › Mises à jour
  majTitre: 'Mises à jour',
  majLead: 'Les nouvelles versions sont publiées sur la page GitHub du projet.',
  majAuDemarrage: 'Rechercher au démarrage',
  majAuDemarrageAide:
    'Seul le numéro de la dernière version est demandé ; aucune donnée n’est envoyée.',

  // screens/reglages/Reglages.tsx — Enregistrement
  recTitre: 'Enregistrement',
  recLead: 'Réglages appliqués à chaque nouvel enregistrement.',
  qualiteVideo: 'Qualité vidéo',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto : définition de l’écran, jusqu’à 1440p. Le 4K produit des fichiers plus lourds.',
  compteARebours: 'Compte à rebours',
  compteAReboursAide: 'Trois secondes avant le début',
  inverserCamera: 'Inverser la caméra',
  inverserCameraAide: 'Effet miroir sur la bulle',
  sonOrdinateur: 'Son de l’ordinateur',
  sonOrdinateurAide: 'Enregistré avec le micro (vidéos, musique, notifications)',
  surlignerClics: 'Surligner les clics',
  surlignerClicsAideMac:
    'En mode Écran ou Zone. macOS demande l’autorisation « Surveillance de l’entrée ».',
  surlignerClicsAide: 'En mode Écran ou Zone : un cercle rouge à chaque clic',
  zoomClics: 'Zoom sur les clics',
  zoomClicsAide: 'En mode Écran ou Zone : des zooms vous sont proposés au montage',
  masquerIcones: 'Masquer les icônes du bureau',
  masquerIconesAide: 'Pendant l’enregistrement ; elles reviennent à l’arrêt',
  raccourcisTitre: 'Raccourcis clavier',
  raccourciDemarrer: 'Démarrer / arrêter',
  raccourciRepere: 'Ajouter un repère (pendant l’enregistrement)',
  raccourciCapture: 'Capture d’écran',
  raccourciRechercher: 'Rechercher',

  // screens/reglages/Reglages.tsx — Sous-titres
  sousTitresTitre: 'Sous-titres',
  sousTitresLead: 'Transcription sur cet ordinateur, sans envoyer l’audio.',
  genererAuto: 'Générer automatiquement',
  genererAutoAide: 'Dès la fin de l’enregistrement, une fois le modèle installé',
  langueParlee: 'Langue parlée',
  detecter: 'Détecter',
  langueFr: 'Français',
  langueEn: 'Anglais',
  langueEs: 'Espagnol',
  langueDe: 'Allemand',
  langueIt: 'Italien',
  languePt: 'Portugais',
  langueNl: 'Néerlandais',
  langueAr: 'Arabe',

  // screens/reglages/Reglages.tsx — Sous-titres › Modèle de transcription
  modeleSupprime: 'Modèle de transcription supprimé',
  modeleTitre: 'Modèle de transcription',
  modeleLead: 'Whisper, téléchargé une seule fois puis utilisé hors connexion.',
  modeleTelechargement: 'Téléchargement : {received} sur {total}',
  modeleProgression: 'Téléchargement du modèle',
  annulerTelechargement: 'Annuler le téléchargement',
  modeleInstalle: 'Installé · {size}',
  supprimerModele: 'Supprimer le modèle…',
  modeleNonInstalle: 'Non installé · {size} à télécharger',
  telechargerModele: 'Télécharger le modèle',
  supprimerModeleTitre: 'Supprimer le modèle de transcription ?',
  supprimerModeleTexte:
    'Les sous-titres déjà créés sont conservés. Il faudra retélécharger le modèle ({size}) pour transcrire de nouvelles vidéos.',

  // screens/reglages/Reglages.tsx — Données
  stockageTitre: 'Stockage',
  stockageLead: 'Vos vidéos restent sur cet ordinateur.',
  stockageUtilise: {
    one: '{size} utilisés · {count} vidéo',
    other: '{size} utilisés · {count} vidéos',
  },
  ouvrirDossier: 'Ouvrir le dossier',
  conservationTitre: 'Conservation',
  conservationLead:
    'Les vidéos archivées passent à la corbeille après ce délai, puis sont effacées 30 jours plus tard.',
  conservationLabel: 'Conservation des vidéos archivées',
  conservation6Mois: '6 mois',
  conservation1An: '1 an',
  conservation2Ans: '2 ans',
  conservationJamais: 'Jamais',

  // screens/reglages/Reglages.tsx — À propos
  version: 'Version {version}',
  licenceTexte: 'Application libre et gratuite, publiée par Sargo Digital sous licence Apache 2.0.',
  creePar: 'Créé par Sargo Digital',
  telechargezLeVotre: 'Téléchargez le vôtre gratuitement',
  redemarrerInstaller: 'Redémarrer et installer',
  ouvrirPageProjet: 'Ouvrir la page du projet',
  rechercherMaj: 'Rechercher une mise à jour',
  licencesTitre: 'Licences et code source',
  licencesLead:
    'Sargo Clip s’appuie sur des logiciels libres, dont Electron, FFmpeg (licence GPL) et ONNX Runtime. Le code source de l’application et celui de FFmpeg sont disponibles.',
  voirLicences: 'Voir les licences',
  codeSource: 'Code source',
  confidentialiteTitre: 'Confidentialité',
  confidentialiteLead:
    'Aucun compte, aucune statistique d’utilisation. Vos vidéos, transcriptions et réglages restent sur cet ordinateur. Internet sert uniquement à télécharger le modèle de transcription (si vous l’acceptez) et à rechercher les mises à jour (désactivable).',

  // settings/useUpdates.ts — état des mises à jour
  majEtatAucune: 'Aucune recherche de mise à jour depuis le démarrage.',
  majEtatRecherche: 'Recherche d’une nouvelle version…',
  majEtatAJour: 'Vous avez la dernière version.',
  majEtatDisponible: 'Version {version} disponible, téléchargement…',
  majEtatTelechargement: 'Téléchargement de la version {version} : {percent} %',
  majEtatPrete: 'La version {version} est prête. Redémarrez pour l’installer.',
  majEtatNonPrisEnCharge:
    'Les mises à jour automatiques sont disponibles dans l’application installée. Les nouvelles versions se téléchargent depuis la page du projet.',
}
