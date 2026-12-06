import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Biblioteca mea',
  nouveauDossier: 'Dosar nou',
  nouvelleVideo: 'Videoclip nou',
  contenus: 'Conținut',
  videos: 'Videoclipuri',
  archives: 'Arhivă',
  capturesEcran: 'Capturi de ecran',
  corbeille: 'Coș',
  nbVideos: {
    one: '{count} videoclip',
    few: '{count} videoclipuri',
    other: '{count} de videoclipuri',
  },
  videosImportees: {
    one: 'Videoclip importat',
    few: '{count} videoclipuri importate',
    other: '{count} de videoclipuri importate',
  },
  formatNonPrisEnCharge: 'Format neacceptat: {fichiers}',
  dossiers: 'Dosare',
  filtrerParTag: 'Filtrează după etichetă',
  toutesMesVideos: 'Toate videoclipurile mele',
  videArchivesTitre: 'Niciun videoclip arhivat',
  videArchivesTexte:
    'Videoclipurile arhivate rămân accesibile prin link, fără să aglomereze biblioteca.',
  videFiltreTitre: 'Niciun videoclip găsit',
  videFiltreTexte: 'Încercați alt filtru sau altă căutare.',
  videTitre: 'Încă niciun videoclip',
  videTexte:
    'Înregistrările apar aici imediat ce sunt gata. Puteți și să trageți un fișier video pe această pagină.',
  actionsGroupees: 'Acțiuni în bloc',
  selectionnees: {
    one: 'Selectat: {count}',
    few: 'Selectate: {count}',
    other: 'Selectate: {count}',
  },
  deplacer: 'Mută',
  archiver: 'Arhivează',
  supprimer: 'Șterge',
  annulerSelection: 'Anulează selecția',
} satisfies Catalog['bibliotheque']
