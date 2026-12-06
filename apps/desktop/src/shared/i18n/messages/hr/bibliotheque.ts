import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Moja biblioteka',
  nouveauDossier: 'Nova mapa',
  nouvelleVideo: 'Novi videozapis',
  contenus: 'Sadržaj',
  videos: 'Videozapisi',
  archives: 'Arhiva',
  capturesEcran: 'Snimke zaslona',
  corbeille: 'Smeće',
  nbVideos: { one: '{count} videozapis', few: '{count} videozapisa', other: '{count} videozapisa' },
  videosImportees: {
    one: '{count} videozapis uvezen',
    few: '{count} videozapisa uvezena',
    other: '{count} videozapisa uvezeno',
  },
  formatNonPrisEnCharge: 'Format nije podržan: {fichiers}',
  dossiers: 'Mape',
  filtrerParTag: 'Filtriraj po oznaci',
  toutesMesVideos: 'Svi moji videozapisi',
  videArchivesTitre: 'Nema arhiviranih videozapisa',
  videArchivesTexte:
    'Arhivirani videozapisi ostaju dostupni putem poveznice, a ne zatrpavaju biblioteku.',
  videFiltreTitre: 'Nije pronađen nijedan videozapis',
  videFiltreTexte: 'Pokušajte s drugim filtrom ili pretraživanjem.',
  videTitre: 'Još nema videozapisa',
  videTexte:
    'Vaše se snimke ovdje prikazuju čim su gotove. Na ovu stranicu možete i povući videodatoteku.',
  actionsGroupees: 'Skupne radnje',
  selectionnees: { one: '{count} odabran', few: '{count} odabrana', other: '{count} odabrano' },
  deplacer: 'Premjesti',
  archiver: 'Arhiviraj',
  supprimer: 'Izbriši',
  annulerSelection: 'Poništi odabir',
} satisfies Catalog['bibliotheque']
