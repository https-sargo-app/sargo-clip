import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Meine Bibliothek',
  nouveauDossier: 'Neuer Ordner',
  nouvelleVideo: 'Neues Video',
  contenus: 'Inhalte',
  videos: 'Videos',
  archives: 'Archiv',
  capturesEcran: 'Screenshots',
  corbeille: 'Papierkorb',
  nbVideos: { one: '{count} Video', other: '{count} Videos' },
  videosImportees: { one: 'Video importiert', other: '{count} Videos importiert' },
  formatNonPrisEnCharge: 'Format nicht unterstützt: {fichiers}',
  dossiers: 'Ordner',
  filtrerParTag: 'Nach Tag filtern',
  toutesMesVideos: 'Alle meine Videos',
  videArchivesTitre: 'Keine archivierten Videos',
  videArchivesTexte:
    'Archivierte Videos bleiben über ihren Link erreichbar, ohne die Bibliothek zu überladen.',
  videFiltreTitre: 'Keine Videos gefunden',
  videFiltreTexte: 'Versuchen Sie einen anderen Filter oder eine andere Suche.',
  videTitre: 'Noch keine Videos',
  videTexte:
    'Ihre Aufnahmen erscheinen hier, sobald sie fertig sind. Sie können auch eine Videodatei auf diese Seite ziehen.',
  actionsGroupees: 'Sammelaktionen',
  selectionnees: { one: '{count} ausgewählt', other: '{count} ausgewählt' },
  deplacer: 'Verschieben',
  archiver: 'Archivieren',
  supprimer: 'Löschen',
  annulerSelection: 'Auswahl aufheben',
} satisfies Catalog['bibliotheque']
