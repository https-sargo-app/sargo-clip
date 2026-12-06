import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Velg «{title}»',
  actions: 'Handlinger',
  actionsPour: 'Handlinger for «{title}»',
  partager: 'Del …',
  renommer: 'Gi nytt navn',
  deplacerVers: 'Flytt til …',
  dupliquer: 'Dupliser',
  afficherDansDossier: 'Vis i mappe',
  desarchiver: 'Fjern fra arkiv',
  archiver: 'Arkiver',
  supprimer: 'Slett',

  // toast.tsx
  annulerToast: 'Angre',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Avbryt',

  // captions.ts
  styleClassique: 'Klassisk',
  styleContour: 'Kontur',
  styleMotAMot: 'Ord for ord',
  styleReseaux: 'Sosial',
  styleMinimal: 'Minimal',
  styleBandeau: 'Bånd',
  positionHaut: 'Topp',
  positionMilieu: 'Midt',
  positionBas: 'Bunn',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Ingen undertekster ennå',
  transcriptionLocale:
    'Transkripsjonen skjer på datamaskinen din. Deretter kan du rette hver linje og eksportere til .srt.',
  transcription: 'Transkripsjon',
  enAttenteModele: 'Venter på modellen …',
  enAttente: 'Venter …',
  transcriptionPourcentage: 'Transkriberer … {percent} %',
  genererSousTitres: 'Lag undertekster',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkripsjon er slått på',
  activerTranscription: 'Slå på transkripsjon',
  activerTranscriptionDescription:
    'Undertekstene lages på datamaskinen din. Videoene dine sendes aldri på nettet.',
  continuerArrierePlan: 'Fortsett i bakgrunnen',
  annulerTelechargement: 'Avbryt nedlastingen',
  plusTard: 'Senere',
  telechargerTaille: 'Last ned ({size})',
  modeleUneFois:
    'Talegjenkjenningsmodellen Whisper (OpenAI, åpen kildekode) lastes ned én gang, deretter fungerer alt uten nett.',
  modeleLangue:
    'Språket gjenkjennes automatisk, og undertekstene kan redigeres og eksporteres til .srt.',
  modeleDuree:
    'En video på 5 minutter transkriberes på noen få minutter, avhengig av datamaskinen.',
  telechargementModele: 'Laster ned modellen',
  telechargementAvancement: 'Laster ned … {received} av {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video arkivert', other: '{count} videoer arkivert' },
  videosDesarchivees: {
    one: 'Video fjernet fra arkivet',
    other: '{count} videoer fjernet fra arkivet',
  },
  videosSupprimees: { one: 'Video slettet', other: '{count} videoer slettet' },
  videoRenommee: 'Videoen har fått nytt navn',
  videoDupliquee: 'Videoen er duplisert',
  fermer: 'Lukk',
  enregistrer: 'Lagre',
  renommerVideo: 'Gi videoen nytt navn',
  titre: 'Tittel',
  deplacerVersDossier: 'Flytt til en mappe',
  nbVideosADeplacer: { one: '{count} video', other: '{count} videoer' },
  deplaceVers: 'Flyttet til «{name}»',
  retireDuDossier: 'Fjernet fra mappen',
  deplacer: 'Flytt',
  dossier: 'Mappe',
  aucunDossier: 'Ingen mappe',
  creerDossierDabord: 'Opprett først en mappe med «Ny mappe».',
  supprimerVideo: 'Vil du slette «{title}»?',
  supprimerVideos: { one: 'Vil du slette {count} video?', other: 'Vil du slette {count} videoer?' },
  supprimerDescription: 'Videoen ligger i papirkurven i 30 dager før den slettes permanent.',
  nouveauDossier: 'Ny mappe',
  nomDossier: 'Mappenavn',
  creer: 'Opprett',
  dossierCree: 'Mappen er opprettet',
} satisfies Catalog['composants']
