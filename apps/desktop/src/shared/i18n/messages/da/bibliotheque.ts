import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Mit bibliotek',
  nouveauDossier: 'Ny mappe',
  nouvelleVideo: 'Ny video',
  contenus: 'Indhold',
  videos: 'Videoer',
  archives: 'Arkiv',
  capturesEcran: 'Skærmbilleder',
  corbeille: 'Papirkurv',
  nbVideos: { one: '{count} video', other: '{count} videoer' },
  videosImportees: { one: 'Video importeret', other: '{count} videoer importeret' },
  formatNonPrisEnCharge: 'Formatet understøttes ikke: {fichiers}',
  dossiers: 'Mapper',
  filtrerParTag: 'Filtrér efter tag',
  toutesMesVideos: 'Alle mine videoer',
  videArchivesTitre: 'Ingen arkiverede videoer',
  videArchivesTexte:
    'Arkiverede videoer kan stadig nås via deres link uden at fylde i biblioteket.',
  videFiltreTitre: 'Ingen videoer fundet',
  videFiltreTexte: 'Prøv et andet filter eller en anden søgning.',
  videTitre: 'Ingen videoer endnu',
  videTexte:
    'Dine optagelser vises her, så snart de er færdige. Du kan også trække en videofil ind på denne side.',
  actionsGroupees: 'Massehandlinger',
  selectionnees: { one: '{count} valgt', other: '{count} valgt' },
  deplacer: 'Flyt',
  archiver: 'Arkivér',
  supprimer: 'Slet',
  annulerSelection: 'Fravælg alle',
} satisfies Catalog['bibliotheque']
