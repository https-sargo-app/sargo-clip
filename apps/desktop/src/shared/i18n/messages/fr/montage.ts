/** Écran 5 — montage : frise, zooms, modification par la transcription. */
export default {
  // Zooms proposés et ajoutés (Montage.tsx)
  nbZoomsProposes: {
    one: '{count} zoom proposé à partir de vos clics',
    other: '{count} zooms proposés à partir de vos clics',
  },
  placerSurOrigine: 'Placez la lecture sur la vidéo d’origine.',
  placerAvantFin: 'Placez la lecture à plus d’une seconde de la fin.',
  zoomDejaIci: 'Un zoom est déjà placé à cet endroit.',
  zoomsProposes: 'Zooms proposés à partir de vos clics',
  aucunClic: 'Aucun clic à zoomer',
  // Clips et enregistrement (Montage.tsx)
  placerLoinBord: 'Placez la lecture à plus d’une seconde du bord du clip.',
  garderUnClip: 'Le montage doit garder au moins un clip.',
  clipAjoute: 'Clip ajouté',
  montageEnregistre: 'Montage enregistré',
  // En-tête (Montage.tsx)
  termine: 'Terminé',
  rechercherTranscription: 'Rechercher dans la transcription',
  annulerDerniereAction: 'Annuler la dernière action',
  retablir: 'Rétablir',
  revenirOriginal: 'Revenir à l’original',
  modifierTranscription: 'Modifier par la transcription',
  couperAssembler: 'Couper et assembler',
  progression: 'Montage… {percent} %',
  // Aperçu et lecture (Montage.tsx)
  apercu: 'Aperçu du montage',
  clipPosition: 'Clip {n} · {time}',
  fin: 'Fin',
  reculer: 'Reculer de 5 secondes',
  avancer: 'Avancer de 5 secondes',
  positionLecture: 'Position de lecture',
  // Frise (Montage.tsx)
  scinderA: 'Scinder à {time}',
  supprimerClip: 'Supprimer le clip',
  ajouterClip: 'Ajouter un clip',
  ajouterZoom: 'Ajouter un zoom',
  proposerZooms: 'Proposer les zooms des clics',
  clipLabel: 'Clip {n} · {duration}, {title}',
  aideRognage: 'Rognez la vidéo en faisant glisser les poignées, puis utilisez « Scinder ».',
  enSavoirPlus: 'En savoir plus sur le découpage',
  // Modification par la transcription (Montage.tsx)
  couperSilences: 'Couper les silences',
  nbMotsParasitesRetires: {
    one: '{count} mot parasite retiré',
    other: '{count} mots parasites retirés',
  },
  retirerMotsParasites: 'Retirer les mots parasites',
  fermerRecherche: 'Fermer la recherche',
  aideMots: 'Cliquez sur un mot pour le couper de la vidéo, cliquez à nouveau pour le restaurer.',
  silenceDe: 'Silence de {seconds} s',
  secondes: '{seconds} s',
  // Dialogue d'aide « Découper une vidéo » (Montage.tsx)
  aideTitre: 'Découper une vidéo',
  compris: 'J’ai compris',
  aideSelection:
    'Cliquez sur un clip pour le sélectionner, puis faites glisser ses poignées noires.',
  aideScinder: '« Scinder » coupe le clip à l’endroit de la lecture.',
  aideSupprimer: '« Supprimer le clip » retire le clip sélectionné.',
  aideAjouter: '« Ajouter un clip » place une autre vidéo de la bibliothèque à la fin.',
  aideOriginal:
    'La vidéo d’origine est gardée : « Revenir à l’original » annule tout le montage, même après l’enregistrement.',
  // Dialogue « Ajouter un clip » (Montage.tsx)
  rechercher: 'Rechercher',
  rechercherBibliotheque: 'Rechercher dans la bibliothèque',
  aucuneCorrespondance: 'Aucune vidéo ne correspond.',
  aucuneAutreVideo: 'Aucune autre vidéo dans la bibliothèque.',
  ajouter: 'Ajouter',
  ajouteALaFin: 'Le clip est ajouté à la fin de la vidéo.',
  // Rangée et réglages des zooms (ZoomTrack.tsx)
  zooms: 'Zooms',
  niveau: '×{scale}',
  zoomItem: 'Zoom {n}, {start} → {end}, {scale}',
  aucunZoom: 'Aucun zoom',
  zoomN: 'Zoom {n}',
  niveauZoom: 'Niveau du zoom',
  placerCentre: 'Cliquez sur l’aperçu pour placer le centre du zoom.',
  supprimerZoom: 'Supprimer le zoom',
  fermerReglagesZoom: 'Fermer les réglages du zoom',
}
