import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Vælg »{title}«',
  actions: 'Handlinger',
  actionsPour: 'Handlinger for »{title}«',
  partager: 'Del…',
  renommer: 'Omdøb',
  deplacerVers: 'Flyt til…',
  dupliquer: 'Duplikér',
  afficherDansDossier: 'Vis i mappe',
  desarchiver: 'Fjern fra arkiv',
  archiver: 'Arkivér',
  supprimer: 'Slet',

  // toast.tsx
  annulerToast: 'Fortryd',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Annuller',

  // captions.ts
  styleClassique: 'Klassisk',
  styleContour: 'Kontur',
  styleMotAMot: 'Ord for ord',
  styleReseaux: 'Sociale medier',
  styleMinimal: 'Minimal',
  styleBandeau: 'Banner',
  positionHaut: 'Øverst',
  positionMilieu: 'Midt',
  positionBas: 'Nederst',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Ingen undertekster endnu',
  transcriptionLocale:
    'Transskriptionen sker på din computer. Bagefter kan du rette hver linje og eksportere den som .srt.',
  transcription: 'Transskription',
  enAttenteModele: 'Venter på modellen…',
  enAttente: 'Venter…',
  transcriptionPourcentage: 'Transskriberer… {percent} %',
  genererSousTitres: 'Opret undertekster',

  // ModelDialog.tsx
  transcriptionActivee: 'Transskription slået til',
  activerTranscription: 'Slå transskription til',
  activerTranscriptionDescription:
    'Underteksterne oprettes på din computer. Dine videoer sendes aldrig ud på nettet.',
  continuerArrierePlan: 'Fortsæt i baggrunden',
  annulerTelechargement: 'Annuller download',
  plusTard: 'Senere',
  telechargerTaille: 'Hent ({size})',
  modeleUneFois:
    'Talegenkendelsesmodellen Whisper (OpenAI, open source) hentes én gang, og derefter fungerer alt offline.',
  modeleLangue:
    'Sproget genkendes automatisk, og underteksterne kan redigeres og eksporteres som .srt.',
  modeleDuree: 'En video på 5 minutter transskriberes på få minutter, afhængigt af din computer.',
  telechargementModele: 'Download af modellen',
  telechargementAvancement: 'Henter… {received} af {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video arkiveret', other: '{count} videoer arkiveret' },
  videosDesarchivees: {
    one: 'Video fjernet fra arkiv',
    other: '{count} videoer fjernet fra arkiv',
  },
  videosSupprimees: { one: 'Video slettet', other: '{count} videoer slettet' },
  videoRenommee: 'Videoen er omdøbt',
  videoDupliquee: 'Videoen er duplikeret',
  fermer: 'Luk',
  enregistrer: 'Gem',
  renommerVideo: 'Omdøb video',
  titre: 'Titel',
  deplacerVersDossier: 'Flyt til en mappe',
  nbVideosADeplacer: { one: '{count} video', other: '{count} videoer' },
  deplaceVers: 'Flyttet til »{name}«',
  retireDuDossier: 'Fjernet fra mappen',
  deplacer: 'Flyt',
  dossier: 'Mappe',
  aucunDossier: 'Ingen mappe',
  creerDossierDabord: 'Opret først en mappe med »Ny mappe«.',
  supprimerVideo: 'Slet »{title}«?',
  supprimerVideos: { one: 'Slet {count} video?', other: 'Slet {count} videoer?' },
  supprimerDescription: 'Videoen ligger i papirkurven i 30 dage, før den slettes permanent.',
  nouveauDossier: 'Ny mappe',
  nomDossier: 'Mappenavn',
  creer: 'Opret',
  dossierCree: 'Mappen er oprettet',
} satisfies Catalog['composants']
