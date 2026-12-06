/** Composants partagés de la fenêtre principale (renderer/src/components). */
export default {
  // VideoCard.tsx
  selectionnerVideo: 'Sélectionner « {title} »',
  actions: 'Actions',
  actionsPour: 'Actions pour « {title} »',
  partager: 'Partager…',
  renommer: 'Renommer',
  deplacerVers: 'Déplacer vers…',
  dupliquer: 'Dupliquer',
  afficherDansDossier: 'Afficher dans le dossier',
  desarchiver: 'Désarchiver',
  archiver: 'Archiver',
  supprimer: 'Supprimer',

  // toast.tsx
  annulerToast: 'Annuler',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Annuler',

  // captions.ts
  styleClassique: 'Classique',
  styleContour: 'Contour',
  styleMotAMot: 'Mot à mot',
  styleReseaux: 'Réseaux',
  styleMinimal: 'Minimal',
  styleBandeau: 'Bandeau',
  positionHaut: 'Haut',
  positionMilieu: 'Milieu',
  positionBas: 'Bas',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Pas encore de sous-titres',
  transcriptionLocale:
    'La transcription est faite sur votre ordinateur. Vous pourrez ensuite corriger chaque ligne et l’exporter en .srt.',
  transcription: 'Transcription',
  enAttenteModele: 'En attente du modèle…',
  enAttente: 'En attente…',
  transcriptionPourcentage: 'Transcription… {percent} %',
  genererSousTitres: 'Générer les sous-titres',

  // ModelDialog.tsx
  transcriptionActivee: 'Transcription activée',
  activerTranscription: 'Activer la transcription',
  activerTranscriptionDescription:
    'Les sous-titres sont créés sur votre ordinateur. Vos vidéos ne sont jamais envoyées en ligne.',
  continuerArrierePlan: 'Continuer en arrière-plan',
  annulerTelechargement: 'Annuler le téléchargement',
  plusTard: 'Plus tard',
  telechargerTaille: 'Télécharger ({size})',
  modeleUneFois:
    'Le modèle de reconnaissance vocale Whisper (OpenAI, open source) est téléchargé une seule fois, puis tout fonctionne hors connexion.',
  modeleLangue: 'Langue détectée automatiquement, sous-titres modifiables et exportables en .srt.',
  modeleDuree: 'Une vidéo de 5 minutes est transcrite en quelques minutes, selon votre ordinateur.',
  telechargementModele: 'Téléchargement du modèle',
  telechargementAvancement: 'Téléchargement… {received} sur {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Vidéo archivée', other: '{count} vidéos archivées' },
  videosDesarchivees: { one: 'Vidéo désarchivée', other: '{count} vidéos désarchivées' },
  videosSupprimees: { one: 'Vidéo supprimée', other: '{count} vidéos supprimées' },
  videoRenommee: 'Vidéo renommée',
  videoDupliquee: 'Vidéo dupliquée',
  fermer: 'Fermer',
  enregistrer: 'Enregistrer',
  renommerVideo: 'Renommer la vidéo',
  titre: 'Titre',
  deplacerVersDossier: 'Déplacer vers un dossier',
  nbVideosADeplacer: { one: '{count} vidéo(s)', other: '{count} vidéo(s)' },
  deplaceVers: 'Déplacé vers « {name} »',
  retireDuDossier: 'Retiré du dossier',
  deplacer: 'Déplacer',
  dossier: 'Dossier',
  aucunDossier: 'Aucun dossier',
  creerDossierDabord: 'Créez d’abord un dossier avec « Nouveau dossier ».',
  supprimerVideo: 'Supprimer « {title} » ?',
  supprimerVideos: { one: 'Supprimer {count} vidéo ?', other: 'Supprimer {count} vidéos ?' },
  supprimerDescription: 'La vidéo reste 30 jours dans la corbeille avant suppression définitive.',
  nouveauDossier: 'Nouveau dossier',
  nomDossier: 'Nom du dossier',
  creer: 'Créer',
  dossierCree: 'Dossier créé',
}
