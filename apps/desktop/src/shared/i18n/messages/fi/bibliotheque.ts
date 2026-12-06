import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Oma kirjasto',
  nouveauDossier: 'Uusi kansio',
  nouvelleVideo: 'Uusi video',
  contenus: 'Sisältö',
  videos: 'Videot',
  archives: 'Arkisto',
  capturesEcran: 'Kuvakaappaukset',
  corbeille: 'Roskakori',
  nbVideos: { one: '{count} video', other: '{count} videota' },
  videosImportees: { one: 'Video tuotu', other: '{count} videota tuotu' },
  formatNonPrisEnCharge: 'Muotoa ei tueta: {fichiers}',
  dossiers: 'Kansiot',
  filtrerParTag: 'Suodata tunnisteen mukaan',
  toutesMesVideos: 'Kaikki videoni',
  videArchivesTitre: 'Ei arkistoituja videoita',
  videArchivesTexte:
    'Arkistoidut videot ovat yhä saatavilla linkin kautta, mutta ne eivät täytä kirjastoa.',
  videFiltreTitre: 'Videoita ei löytynyt',
  videFiltreTexte: 'Kokeile toista suodatinta tai hakua.',
  videTitre: 'Ei vielä videoita',
  videTexte:
    'Nauhoitteesi näkyvät täällä heti, kun ne ovat valmiita. Voit myös vetää videotiedoston tälle sivulle.',
  actionsGroupees: 'Joukkotoiminnot',
  selectionnees: { one: '{count} valittu', other: '{count} valittu' },
  deplacer: 'Siirrä',
  archiver: 'Arkistoi',
  supprimer: 'Poista',
  annulerSelection: 'Tyhjennä valinta',
} satisfies Catalog['bibliotheque']
