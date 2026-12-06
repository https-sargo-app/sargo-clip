import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Atlasīt „{title}”',
  actions: 'Darbības',
  actionsPour: 'Darbības: „{title}”',
  partager: 'Kopīgot…',
  renommer: 'Pārdēvēt',
  deplacerVers: 'Pārvietot uz…',
  dupliquer: 'Dublēt',
  afficherDansDossier: 'Rādīt mapē',
  desarchiver: 'Atarhivēt',
  archiver: 'Arhivēt',
  supprimer: 'Dzēst',

  // toast.tsx
  annulerToast: 'Atsaukt',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Atcelt',

  // captions.ts
  styleClassique: 'Klasisks',
  styleContour: 'Kontūra',
  styleMotAMot: 'Pa vārdam',
  styleReseaux: 'Sociālie tīkli',
  styleMinimal: 'Minimāls',
  styleBandeau: 'Josla',
  positionHaut: 'Augšā',
  positionMilieu: 'Vidū',
  positionBas: 'Apakšā',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Vēl nav subtitru',
  transcriptionLocale:
    'Transkripcija notiek jūsu datorā. Pēc tam varēsiet labot katru rindiņu un eksportēt subtitrus .srt formātā.',
  transcription: 'Transkripcija',
  enAttenteModele: 'Gaida modeli…',
  enAttente: 'Gaida…',
  transcriptionPourcentage: 'Transkribē… {percent}%',
  genererSousTitres: 'Ģenerēt subtitrus',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkripcija ieslēgta',
  activerTranscription: 'Ieslēgt transkripciju',
  activerTranscriptionDescription:
    'Subtitri tiek izveidoti jūsu datorā. Jūsu video nekad netiek sūtīti tiešsaistē.',
  continuerArrierePlan: 'Turpināt fonā',
  annulerTelechargement: 'Atcelt lejupielādi',
  plusTard: 'Vēlāk',
  telechargerTaille: 'Lejupielādēt ({size})',
  modeleUneFois:
    'Whisper runas atpazīšanas modelis (OpenAI, atvērtā pirmkoda) tiek lejupielādēts tikai vienreiz, pēc tam viss darbojas bezsaistē.',
  modeleLangue:
    'Valoda tiek noteikta automātiski, subtitrus var rediģēt un eksportēt .srt formātā.',
  modeleDuree: '5 minūšu video tiek transkribēts dažās minūtēs atkarībā no jūsu datora.',
  telechargementModele: 'Modeļa lejupielāde',
  telechargementAvancement: 'Lejupielādē… {received} no {total}',

  // useVideoActions.tsx
  videosArchivees: {
    zero: '{count} video arhivēti',
    one: '{count} video arhivēts',
    other: '{count} video arhivēti',
  },
  videosDesarchivees: {
    zero: '{count} video atarhivēti',
    one: '{count} video atarhivēts',
    other: '{count} video atarhivēti',
  },
  videosSupprimees: {
    zero: '{count} video izdzēsti',
    one: '{count} video izdzēsts',
    other: '{count} video izdzēsti',
  },
  videoRenommee: 'Video pārdēvēts',
  videoDupliquee: 'Video dublēts',
  fermer: 'Aizvērt',
  enregistrer: 'Saglabāt',
  renommerVideo: 'Pārdēvēt video',
  titre: 'Nosaukums',
  deplacerVersDossier: 'Pārvietot uz mapi',
  nbVideosADeplacer: { zero: '{count} video', one: '{count} video', other: '{count} video' },
  deplaceVers: 'Pārvietots uz „{name}”',
  retireDuDossier: 'Izņemts no mapes',
  deplacer: 'Pārvietot',
  dossier: 'Mape',
  aucunDossier: 'Nav mapes',
  creerDossierDabord: 'Vispirms izveidojiet mapi, izmantojot „Jauna mape”.',
  supprimerVideo: 'Vai dzēst „{title}”?',
  supprimerVideos: {
    zero: 'Vai dzēst {count} video?',
    one: 'Vai dzēst {count} video?',
    other: 'Vai dzēst {count} video?',
  },
  supprimerDescription: 'Video paliek atkritnē 30 dienas, pirms tiek neatgriezeniski izdzēsts.',
  nouveauDossier: 'Jauna mape',
  nomDossier: 'Mapes nosaukums',
  creer: 'Izveidot',
  dossierCree: 'Mape izveidota',
} satisfies Catalog['composants']
