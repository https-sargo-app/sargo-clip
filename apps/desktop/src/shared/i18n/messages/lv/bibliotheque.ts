import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Mana bibliotēka',
  nouveauDossier: 'Jauna mape',
  nouvelleVideo: 'Jauns video',
  contenus: 'Saturs',
  videos: 'Video',
  archives: 'Arhīvs',
  capturesEcran: 'Ekrānuzņēmumi',
  corbeille: 'Atkritne',
  nbVideos: { zero: '{count} video', one: '{count} video', other: '{count} video' },
  videosImportees: {
    zero: 'Importēti {count} video',
    one: 'Importēts {count} video',
    other: 'Importēti {count} video',
  },
  formatNonPrisEnCharge: 'Neatbalstīts formāts: {fichiers}',
  dossiers: 'Mapes',
  filtrerParTag: 'Filtrēt pēc birkas',
  toutesMesVideos: 'Visi mani video',
  videArchivesTitre: 'Nav arhivētu video',
  videArchivesTexte:
    'Arhivētie video joprojām ir pieejami, izmantojot saiti, un nepārblīvē bibliotēku.',
  videFiltreTitre: 'Nav atrasts neviens video',
  videFiltreTexte: 'Izmēģiniet citu filtru vai meklēšanu.',
  videTitre: 'Vēl nav neviena video',
  videTexte:
    'Jūsu ieraksti šeit parādās, tiklīdz tie ir pabeigti. Varat arī ievilkt video failu šajā lapā.',
  actionsGroupees: 'Grupas darbības',
  selectionnees: { zero: '{count} atlasīti', one: '{count} atlasīts', other: '{count} atlasīti' },
  deplacer: 'Pārvietot',
  archiver: 'Arhivēt',
  supprimer: 'Dzēst',
  annulerSelection: 'Notīrīt atlasi',
} satisfies Catalog['bibliotheque']
