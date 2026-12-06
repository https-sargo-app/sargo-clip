import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'My library',
  nouveauDossier: 'New folder',
  nouvelleVideo: 'New video',
  contenus: 'Content',
  videos: 'Videos',
  archives: 'Archive',
  capturesEcran: 'Screenshots',
  corbeille: 'Trash',
  nbVideos: { one: '{count} video', other: '{count} videos' },
  videosImportees: { one: 'Video imported', other: '{count} videos imported' },
  formatNonPrisEnCharge: 'Unsupported format: {fichiers}',
  dossiers: 'Folders',
  filtrerParTag: 'Filter by tag',
  toutesMesVideos: 'All my videos',
  videArchivesTitre: 'No archived videos',
  videArchivesTexte:
    'Archived videos stay available through their link without cluttering your library.',
  videFiltreTitre: 'No videos found',
  videFiltreTexte: 'Try another filter or search.',
  videTitre: 'No videos yet',
  videTexte:
    'Your recordings show up here as soon as they’re done. You can also drop a video file on this page.',
  actionsGroupees: 'Bulk actions',
  selectionnees: { one: '{count} selected', other: '{count} selected' },
  deplacer: 'Move',
  archiver: 'Archive',
  supprimer: 'Delete',
  annulerSelection: 'Clear selection',
} satisfies Catalog['bibliotheque']
