import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Mijn bibliotheek',
  nouveauDossier: 'Nieuwe map',
  nouvelleVideo: 'Nieuwe video',
  contenus: 'Inhoud',
  videos: 'Video’s',
  archives: 'Archief',
  capturesEcran: 'Schermafbeeldingen',
  corbeille: 'Prullenmand',
  nbVideos: { one: '{count} video', other: '{count} video’s' },
  videosImportees: { one: 'Video geïmporteerd', other: '{count} video’s geïmporteerd' },
  formatNonPrisEnCharge: 'Niet-ondersteunde indeling: {fichiers}',
  dossiers: 'Mappen',
  filtrerParTag: 'Filteren op tag',
  toutesMesVideos: 'Al mijn video’s',
  videArchivesTitre: 'Geen gearchiveerde video’s',
  videArchivesTexte:
    'Gearchiveerde video’s blijven bereikbaar via hun link, zonder je bibliotheek te vullen.',
  videFiltreTitre: 'Geen video’s gevonden',
  videFiltreTexte: 'Probeer een ander filter of een andere zoekopdracht.',
  videTitre: 'Nog geen video’s',
  videTexte:
    'Je opnamen verschijnen hier zodra ze klaar zijn. Je kunt ook een videobestand naar deze pagina slepen.',
  actionsGroupees: 'Bulkacties',
  selectionnees: { one: '{count} geselecteerd', other: '{count} geselecteerd' },
  deplacer: 'Verplaatsen',
  archiver: 'Archiveren',
  supprimer: 'Verwijderen',
  annulerSelection: 'Selectie opheffen',
} satisfies Catalog['bibliotheque']
