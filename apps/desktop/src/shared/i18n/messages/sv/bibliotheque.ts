import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Mitt bibliotek',
  nouveauDossier: 'Ny mapp',
  nouvelleVideo: 'Ny video',
  contenus: 'Innehåll',
  videos: 'Videor',
  archives: 'Arkiv',
  capturesEcran: 'Skärmbilder',
  corbeille: 'Papperskorg',
  nbVideos: { one: '{count} video', other: '{count} videor' },
  videosImportees: { one: 'Video importerad', other: '{count} videor importerade' },
  formatNonPrisEnCharge: 'Formatet stöds inte: {fichiers}',
  dossiers: 'Mappar',
  filtrerParTag: 'Filtrera efter tagg',
  toutesMesVideos: 'Alla mina videor',
  videArchivesTitre: 'Inga arkiverade videor',
  videArchivesTexte:
    'Arkiverade videor går fortfarande att nå via sin länk, utan att belamra biblioteket.',
  videFiltreTitre: 'Inga videor hittades',
  videFiltreTexte: 'Prova ett annat filter eller en annan sökning.',
  videTitre: 'Inga videor än',
  videTexte:
    'Dina inspelningar visas här så snart de är klara. Du kan också dra en videofil till den här sidan.',
  actionsGroupees: 'Massåtgärder',
  selectionnees: { one: '{count} markerad', other: '{count} markerade' },
  deplacer: 'Flytta',
  archiver: 'Arkivera',
  supprimer: 'Radera',
  annulerSelection: 'Avmarkera',
} satisfies Catalog['bibliotheque']
