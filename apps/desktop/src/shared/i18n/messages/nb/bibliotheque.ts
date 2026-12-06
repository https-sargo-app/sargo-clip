import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Mitt bibliotek',
  nouveauDossier: 'Ny mappe',
  nouvelleVideo: 'Ny video',
  contenus: 'Innhold',
  videos: 'Videoer',
  archives: 'Arkiv',
  capturesEcran: 'Skjermbilder',
  corbeille: 'Papirkurv',
  nbVideos: { one: '{count} video', other: '{count} videoer' },
  videosImportees: { one: 'Video importert', other: '{count} videoer importert' },
  formatNonPrisEnCharge: 'Formatet støttes ikke: {fichiers}',
  dossiers: 'Mapper',
  filtrerParTag: 'Filtrer etter tagg',
  toutesMesVideos: 'Alle videoene mine',
  videArchivesTitre: 'Ingen arkiverte videoer',
  videArchivesTexte:
    'Arkiverte videoer er fortsatt tilgjengelige via lenken, uten å fylle opp biblioteket.',
  videFiltreTitre: 'Fant ingen videoer',
  videFiltreTexte: 'Prøv et annet filter eller et annet søk.',
  videTitre: 'Ingen videoer ennå',
  videTexte:
    'Opptakene dine vises her så snart de er ferdige. Du kan også dra en videofil til denne siden.',
  actionsGroupees: 'Massehandlinger',
  selectionnees: { one: '{count} valgt', other: '{count} valgt' },
  deplacer: 'Flytt',
  archiver: 'Arkiver',
  supprimer: 'Slett',
  annulerSelection: 'Fjern utvalget',
} satisfies Catalog['bibliotheque']
