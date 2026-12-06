import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'La mia libreria',
  nouveauDossier: 'Nuova cartella',
  nouvelleVideo: 'Nuovo video',
  contenus: 'Contenuti',
  videos: 'Video',
  archives: 'Archivio',
  capturesEcran: 'Istantanee schermo',
  corbeille: 'Cestino',
  nbVideos: { one: '{count} video', many: '{count} video', other: '{count} video' },
  videosImportees: {
    one: 'Video importato',
    many: '{count} video importati',
    other: '{count} video importati',
  },
  formatNonPrisEnCharge: 'Formato non supportato: {fichiers}',
  dossiers: 'Cartelle',
  filtrerParTag: 'Filtra per tag',
  toutesMesVideos: 'Tutti i miei video',
  videArchivesTitre: 'Nessun video archiviato',
  videArchivesTexte:
    'I video archiviati restano accessibili dal loro link, senza ingombrare la libreria.',
  videFiltreTitre: 'Nessun video trovato',
  videFiltreTexte: 'Prova un altro filtro o un’altra ricerca.',
  videTitre: 'Ancora nessun video',
  videTexte:
    'Le tue registrazioni compaiono qui appena terminate. Puoi anche trascinare un file video in questa pagina.',
  actionsGroupees: 'Azioni di gruppo',
  selectionnees: {
    one: '{count} selezionato',
    many: '{count} selezionati',
    other: '{count} selezionati',
  },
  deplacer: 'Sposta',
  archiver: 'Archivia',
  supprimer: 'Elimina',
  annulerSelection: 'Annulla selezione',
} satisfies Catalog['bibliotheque']
