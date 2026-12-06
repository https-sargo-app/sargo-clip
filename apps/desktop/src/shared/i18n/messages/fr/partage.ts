/** Partage local d'une vidéo (ShareDialog.tsx). */
export default {
  // ShareDialog.tsx — formats et cadrages
  formatVideo: 'Vidéo',
  formatVerticale: 'Verticale 9:16',
  formatCarree: 'Carrée',
  formatGif: 'GIF',
  formatAudio: 'Audio',
  cadrageCentre: 'Centre',
  cadrageGauche: 'Gauche',
  cadrageDroite: 'Droite',
  cadrageImageEntiere: 'Image entière',

  // ShareDialog.tsx — messages
  preparationEchouee: 'Le fichier n’a pas pu être préparé. {message}',
  partageEchoue: 'Le partage a échoué.',
  copieDansDossier: 'Copié dans « {folder} » : copiez le lien depuis votre service de stockage.',
  videoCopiee: 'Vidéo copiée : collez-la dans un e-mail ou une conversation.',
  gifCopie: 'GIF copié : collez-le dans un e-mail ou une conversation.',
  audioCopie: 'Fichier audio copié : collez-le dans un e-mail ou une conversation.',
  videoExportee: 'Vidéo exportée dans « {folder} »',
  gifExporte: 'GIF exporté dans « {folder} »',
  audioExporte: 'Fichier audio exporté dans « {folder} »',

  // ShareDialog.tsx — dialogue
  titre: 'Partager la vidéo',
  fermer: 'Fermer',
  glisserVers: 'Faites glisser vers un e-mail ou une conversation',
  glisserMiniature: 'Faites glisser la miniature vers un e-mail ou une conversation.',
  format: 'Format',
  qualite: 'Qualité',
  qualiteOriginale: 'Originale',
  qualiteOriginaleTaille: 'Originale · {size}',
  qualiteOptimisee: 'Optimisée · 720p',
  qualiteOptimiseeTaille: 'Optimisée · 720p · {size}',
  aideOptimisee:
    '« Optimisée » : version 720p plus légère, pensée pour l’e-mail et les messageries.',
  cadrage: 'Cadrage',
  aideVerticaleEntiere: 'Pour les stories et vidéos courtes : toute l’image, sur un fond flou.',
  aideVerticaleRecadree:
    'Pour les stories et vidéos courtes : l’image est recadrée, choisissez la partie gardée.',
  aideCarreeEntiere: 'Pour les fils d’actualité : toute l’image, sur un fond flou.',
  aideCarreeRecadree:
    'Pour les fils d’actualité : l’image est recadrée, choisissez la partie gardée.',
  aideGif:
    'Extrait de {seconds} s à partir de {position} (position de lecture), sans son. Pour l’insérer dans un e-mail ou un ticket.',
  pasDeSon: 'Cette vidéo n’a pas de son.',
  sonSeul: 'Le son seul, au format M4A (AAC).',
  sousTitresIncrustes: 'Sous-titres incrustés',
  sousTitresIncrustesAide: 'Avec le style de l’écran Sous-titres, toujours visibles.',
  mention: 'La mention « {credit} » est ajoutée au fichier partagé.',
  preparationVideo: 'Préparation de la vidéo',
  preparationGif: 'Préparation du GIF',
  preparationAudio: 'Préparation de l’audio',
  preparationVideoPourcentage: 'Préparation de la vidéo… {percent} %',
  preparationGifPourcentage: 'Préparation du GIF… {percent} %',
  preparationAudioPourcentage: 'Préparation de l’audio… {percent} %',
  tropLourde:
    'Trop lourde pour la plupart des e-mails (limite d’environ 25 Mo). Choisissez « Optimisée » ou passez par votre dossier de partage.',
  depasseLimite:
    'Le fichier dépasse 25 Mo : préférez votre dossier de partage pour obtenir un lien.',

  // ShareDialog.tsx — actions
  copierVideo: 'Copier la vidéo',
  copierGif: 'Copier le GIF',
  copierAudio: 'Copier l’audio',
  copierVideoAide: 'Puis collez-la dans un e-mail ou une messagerie',
  copierGifAide: 'Puis collez-le dans un e-mail ou une messagerie',
  copierAudioAide: 'Puis collez-le dans un e-mail ou une messagerie',
  partager: 'Partager…',
  partagerAide: 'AirDrop, Mail, Messages et vos autres applications',
  afficherDansDossier: 'Afficher dans le dossier',
  afficherDansDossierAide: 'Pour la joindre ou la glisser depuis l’explorateur de fichiers',
  exporter: 'Exporter…',
  exporterAide: 'Enregistrer une copie où vous voulez',
  envoyerDossierPartage: 'Envoyer vers mon dossier de partage',
  envoyerDossierPartageAide: '{folder} · puis copiez le lien depuis votre service',
  choisirDossierPartage: 'Choisir un dossier de partage…',
  choisirDossierPartageAide:
    'Un dossier synchronisé (OneDrive, Google Drive, Dropbox, iCloud) pour obtenir un lien',
  changerDossier: 'Changer de dossier',
}
