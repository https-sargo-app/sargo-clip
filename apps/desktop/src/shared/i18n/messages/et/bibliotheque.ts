import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Minu teek',
  nouveauDossier: 'Uus kaust',
  nouvelleVideo: 'Uus video',
  contenus: 'Sisu',
  videos: 'Videod',
  archives: 'Arhiiv',
  capturesEcran: 'Kuvatõmmised',
  corbeille: 'Prügikast',
  nbVideos: { one: '{count} video', other: '{count} videot' },
  videosImportees: { one: 'Video imporditud', other: '{count} videot imporditud' },
  formatNonPrisEnCharge: 'Vormingut ei toetata: {fichiers}',
  dossiers: 'Kaustad',
  filtrerParTag: 'Filtreeri sildi järgi',
  toutesMesVideos: 'Kõik minu videod',
  videArchivesTitre: 'Arhiveeritud videoid pole',
  videArchivesTexte:
    'Arhiveeritud videod on lingi kaudu endiselt kättesaadavad, kuid ei risusta teeki.',
  videFiltreTitre: 'Videoid ei leitud',
  videFiltreTexte: 'Proovi muud filtrit või otsingut.',
  videTitre: 'Videoid veel pole',
  videTexte:
    'Sinu lindistused ilmuvad siia kohe, kui need on valmis. Võid ka videofaili sellele lehele lohistada.',
  actionsGroupees: 'Hulgitoimingud',
  selectionnees: { one: '{count} valitud', other: '{count} valitud' },
  deplacer: 'Teisalda',
  archiver: 'Arhiveeri',
  supprimer: 'Kustuta',
  annulerSelection: 'Tühista valik',
} satisfies Catalog['bibliotheque']
