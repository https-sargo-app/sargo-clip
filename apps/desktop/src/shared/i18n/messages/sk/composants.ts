import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Vybrať „{title}“',
  actions: 'Akcie',
  actionsPour: 'Akcie pre „{title}“',
  partager: 'Zdieľať…',
  renommer: 'Premenovať',
  deplacerVers: 'Presunúť do…',
  dupliquer: 'Duplikovať',
  afficherDansDossier: 'Zobraziť v priečinku',
  desarchiver: 'Vrátiť z archívu',
  archiver: 'Archivovať',
  supprimer: 'Odstrániť',

  // toast.tsx
  annulerToast: 'Späť',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Zrušiť',

  // captions.ts
  styleClassique: 'Klasický',
  styleContour: 'Obrys',
  styleMotAMot: 'Slovo po slove',
  styleReseaux: 'Sociálne siete',
  styleMinimal: 'Minimálny',
  styleBandeau: 'Pruh',
  positionHaut: 'Hore',
  positionMilieu: 'V strede',
  positionBas: 'Dole',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Zatiaľ žiadne titulky',
  transcriptionLocale:
    'Prepis prebieha vo vašom počítači. Potom môžete opraviť každý riadok a exportovať titulky do .srt.',
  transcription: 'Prepis',
  enAttenteModele: 'Čaká sa na model…',
  enAttente: 'Čaká sa…',
  transcriptionPourcentage: 'Prepis… {percent} %',
  genererSousTitres: 'Vytvoriť titulky',

  // ModelDialog.tsx
  transcriptionActivee: 'Prepis je zapnutý',
  activerTranscription: 'Zapnúť prepis',
  activerTranscriptionDescription:
    'Titulky sa vytvárajú vo vašom počítači. Vaše videá sa nikdy neodosielajú na internet.',
  continuerArrierePlan: 'Pokračovať na pozadí',
  annulerTelechargement: 'Zrušiť sťahovanie',
  plusTard: 'Neskôr',
  telechargerTaille: 'Stiahnuť ({size})',
  modeleUneFois:
    'Model rozpoznávania reči Whisper (OpenAI, open source) sa stiahne iba raz, potom všetko funguje offline.',
  modeleLangue: 'Jazyk sa rozpozná automaticky, titulky sa dajú upraviť a exportovať do .srt.',
  modeleDuree: 'Päťminútové video sa prepíše za niekoľko minút v závislosti od počítača.',
  telechargementModele: 'Sťahovanie modelu',
  telechargementAvancement: 'Sťahovanie… {received} z {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: 'Video archivované',
    few: 'Archivované {count} videá',
    many: 'Archivované {count} videa',
    other: 'Archivovaných {count} videí',
  },
  videosDesarchivees: {
    one: 'Video vrátené z archívu',
    few: 'Z archívu vrátené {count} videá',
    many: 'Z archívu vrátené {count} videa',
    other: 'Z archívu vrátených {count} videí',
  },
  videosSupprimees: {
    one: 'Video odstránené',
    few: 'Odstránené {count} videá',
    many: 'Odstránené {count} videa',
    other: 'Odstránených {count} videí',
  },
  videoRenommee: 'Video premenované',
  videoDupliquee: 'Video duplikované',
  fermer: 'Zavrieť',
  enregistrer: 'Uložiť',
  renommerVideo: 'Premenovať video',
  titre: 'Názov',
  deplacerVersDossier: 'Presunúť do priečinka',
  nbVideosADeplacer: {
    one: '{count} video',
    few: '{count} videá',
    many: '{count} videa',
    other: '{count} videí',
  },
  deplaceVers: 'Presunuté do „{name}“',
  retireDuDossier: 'Odstránené z priečinka',
  deplacer: 'Presunúť',
  dossier: 'Priečinok',
  aucunDossier: 'Žiadny priečinok',
  creerDossierDabord: 'Najprv vytvorte priečinok pomocou „Nový priečinok“.',
  supprimerVideo: 'Odstrániť „{title}“?',
  supprimerVideos: {
    one: 'Odstrániť {count} video?',
    few: 'Odstrániť {count} videá?',
    many: 'Odstrániť {count} videa?',
    other: 'Odstrániť {count} videí?',
  },
  supprimerDescription: 'Video zostane 30 dní v koši, kým sa natrvalo vymaže.',
  nouveauDossier: 'Nový priečinok',
  nomDossier: 'Názov priečinka',
  creer: 'Vytvoriť',
  dossierCree: 'Priečinok vytvorený',
} satisfies Catalog['composants']
