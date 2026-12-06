import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Select “{title}”',
  actions: 'Actions',
  actionsPour: 'Actions for “{title}”',
  partager: 'Share…',
  renommer: 'Rename',
  deplacerVers: 'Move to…',
  dupliquer: 'Duplicate',
  afficherDansDossier: 'Show in folder',
  desarchiver: 'Unarchive',
  archiver: 'Archive',
  supprimer: 'Delete',

  // toast.tsx
  annulerToast: 'Undo',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Cancel',

  // captions.ts
  styleClassique: 'Classic',
  styleContour: 'Outline',
  styleMotAMot: 'Word by word',
  styleReseaux: 'Social',
  styleMinimal: 'Minimal',
  styleBandeau: 'Banner',
  positionHaut: 'Top',
  positionMilieu: 'Middle',
  positionBas: 'Bottom',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'No captions yet',
  transcriptionLocale:
    'Transcription happens on your computer. You can then fix each line and export it as .srt.',
  transcription: 'Transcription',
  enAttenteModele: 'Waiting for the model…',
  enAttente: 'Waiting…',
  transcriptionPourcentage: 'Transcribing… {percent}%',
  genererSousTitres: 'Generate captions',

  // ModelDialog.tsx
  transcriptionActivee: 'Transcription turned on',
  activerTranscription: 'Turn on transcription',
  activerTranscriptionDescription:
    'Captions are created on your computer. Your videos are never sent online.',
  continuerArrierePlan: 'Continue in background',
  annulerTelechargement: 'Cancel download',
  plusTard: 'Later',
  telechargerTaille: 'Download ({size})',
  modeleUneFois:
    'The Whisper speech recognition model (OpenAI, open source) is downloaded once, then everything works offline.',
  modeleLangue: 'Language detected automatically; captions can be edited and exported as .srt.',
  modeleDuree: 'A 5-minute video is transcribed in a few minutes, depending on your computer.',
  telechargementModele: 'Downloading the model',
  telechargementAvancement: 'Downloading… {received} of {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video archived', other: '{count} videos archived' },
  videosDesarchivees: { one: 'Video unarchived', other: '{count} videos unarchived' },
  videosSupprimees: { one: 'Video deleted', other: '{count} videos deleted' },
  videoRenommee: 'Video renamed',
  videoDupliquee: 'Video duplicated',
  fermer: 'Close',
  enregistrer: 'Save',
  renommerVideo: 'Rename video',
  titre: 'Title',
  deplacerVersDossier: 'Move to a folder',
  nbVideosADeplacer: { one: '{count} video', other: '{count} videos' },
  deplaceVers: 'Moved to “{name}”',
  retireDuDossier: 'Removed from folder',
  deplacer: 'Move',
  dossier: 'Folder',
  aucunDossier: 'No folder',
  creerDossierDabord: 'Create a folder first with “New folder”.',
  supprimerVideo: 'Delete “{title}”?',
  supprimerVideos: { one: 'Delete {count} video?', other: 'Delete {count} videos?' },
  supprimerDescription: 'The video stays in the trash for 30 days before it’s permanently deleted.',
  nouveauDossier: 'New folder',
  nomDossier: 'Folder name',
  creer: 'Create',
  dossierCree: 'Folder created',
} satisfies Catalog['composants']
