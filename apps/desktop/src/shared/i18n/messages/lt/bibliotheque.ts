import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Mano biblioteka',
  nouveauDossier: 'Naujas aplankas',
  nouvelleVideo: 'Naujas vaizdo įrašas',
  contenus: 'Turinys',
  videos: 'Vaizdo įrašai',
  archives: 'Archyvas',
  capturesEcran: 'Ekrano kopijos',
  corbeille: 'Šiukšlinė',
  nbVideos: {
    one: '{count} vaizdo įrašas',
    few: '{count} vaizdo įrašai',
    many: '{count} vaizdo įrašo',
    other: '{count} vaizdo įrašų',
  },
  videosImportees: {
    one: 'Importuotas {count} vaizdo įrašas',
    few: 'Importuoti {count} vaizdo įrašai',
    many: 'Importuota {count} vaizdo įrašo',
    other: 'Importuota {count} vaizdo įrašų',
  },
  formatNonPrisEnCharge: 'Nepalaikomas formatas: {fichiers}',
  dossiers: 'Aplankai',
  filtrerParTag: 'Filtruoti pagal žymą',
  toutesMesVideos: 'Visi mano vaizdo įrašai',
  videArchivesTitre: 'Archyvuotų vaizdo įrašų nėra',
  videArchivesTexte:
    'Archyvuoti vaizdo įrašai lieka pasiekiami per nuorodą ir neapkrauna bibliotekos.',
  videFiltreTitre: 'Vaizdo įrašų nerasta',
  videFiltreTexte: 'Pabandykite kitą filtrą arba paiešką.',
  videTitre: 'Vaizdo įrašų dar nėra',
  videTexte:
    'Jūsų įrašai čia atsiranda, kai tik būna baigti. Taip pat galite nuvilkti vaizdo failą į šį puslapį.',
  actionsGroupees: 'Grupiniai veiksmai',
  selectionnees: {
    one: 'Pažymėtas {count}',
    few: 'Pažymėti {count}',
    many: 'Pažymėta {count}',
    other: 'Pažymėta {count}',
  },
  deplacer: 'Perkelti',
  archiver: 'Archyvuoti',
  supprimer: 'Ištrinti',
  annulerSelection: 'Atšaukti žymėjimą',
} satisfies Catalog['bibliotheque']
