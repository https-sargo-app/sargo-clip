/** Écran 15 — Archives et corbeille (Archives.tsx). */
export default {
  // En-tête et onglets
  maBibliotheque: 'Ma bibliothèque',
  archives: 'Archives',
  corbeille: 'Corbeille',
  viderCorbeille: 'Vider la corbeille',
  onglets: 'Archives et corbeille',
  infoArchives:
    'Une vidéo archivée disparaît de la bibliothèque et son lien ne fonctionne plus, mais elle n’est jamais effacée.',
  infoCorbeille:
    'Les vidéos restent 30 jours dans la corbeille, puis sont effacées définitivement.',
  // Listes vides
  videArchivesTitre: 'Aucune vidéo archivée',
  videArchivesTexte: 'Archivez une vidéo depuis son menu « … » pour la ranger sans la supprimer.',
  videCorbeilleTitre: 'La corbeille est vide',
  videCorbeilleTexte: 'Les vidéos supprimées apparaissent ici pendant 30 jours.',
  // Tableau
  tableauArchives: 'Vidéos archivées',
  tableauCorbeille: 'Vidéos supprimées',
  colonneSelection: 'Sélection',
  colonneVideo: 'Vidéo',
  colonneArchivee: 'Archivée',
  colonneSupprimee: 'Supprimée',
  colonneDuree: 'Durée',
  colonneActions: 'Actions',
  selectionner: 'Sélectionner « {title} »',
  archiveeLe: 'Archivée le {date}',
  supprimeeAujourdhui: 'Supprimée aujourd’hui',
  supprimeeIlYa: { one: 'Supprimée il y a {count} j', other: 'Supprimée il y a {count} j' },
  lienDesactive: 'Lien désactivé pour les clients',
  effaceeDans: { one: 'Effacée dans {count} jours', other: 'Effacée dans {count} jours' },
  restaurer: 'Restaurer',
  supprimer: 'Supprimer',
  // Barre d'actions groupées
  actionsGroupees: 'Actions groupées',
  selectionnees: { one: '{count} sélectionnée(s)', other: '{count} sélectionnée(s)' },
  supprimerDefinitivement: 'Supprimer définitivement',
  mettreCorbeille: 'Mettre à la corbeille',
  // Notifications
  restauree: '« {title} » restaurée dans la bibliothèque',
  restaurees: { one: '{count} vidéo(s) restaurée(s)', other: '{count} vidéo(s) restaurée(s)' },
  deplaceeCorbeille: 'Vidéo déplacée dans la corbeille',
  deplacees: { one: '{count} vidéo(s) déplacée(s)', other: '{count} vidéo(s) déplacée(s)' },
  supprimeeDefinitivement: 'Vidéo supprimée définitivement',
  supprimeesDefinitivement: {
    one: '{count} vidéo(s) supprimée(s) définitivement',
    other: '{count} vidéo(s) supprimée(s) définitivement',
  },
  // Confirmation de suppression
  confirmerUne: 'Supprimer définitivement « {title} » ?',
  confirmerPlusieurs: {
    one: 'Supprimer définitivement {count} vidéo ?',
    other: 'Supprimer définitivement {count} vidéos ?',
  },
  confirmerDescription:
    'Cette action est irréversible : la vidéo et ses fichiers seront effacés du serveur.',
  annuler: 'Annuler',
}
