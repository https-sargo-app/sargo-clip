import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Markera ”{title}”',
  actions: 'Åtgärder',
  actionsPour: 'Åtgärder för ”{title}”',
  partager: 'Dela…',
  renommer: 'Byt namn',
  deplacerVers: 'Flytta till…',
  dupliquer: 'Duplicera',
  afficherDansDossier: 'Visa i mapp',
  desarchiver: 'Ta ur arkiv',
  archiver: 'Arkivera',
  supprimer: 'Radera',

  // toast.tsx
  annulerToast: 'Ångra',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Avbryt',

  // captions.ts
  styleClassique: 'Klassisk',
  styleContour: 'Kontur',
  styleMotAMot: 'Ord för ord',
  styleReseaux: 'Sociala medier',
  styleMinimal: 'Minimal',
  styleBandeau: 'Banderoll',
  positionHaut: 'Överst',
  positionMilieu: 'Mitten',
  positionBas: 'Nederst',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Inga undertexter än',
  transcriptionLocale:
    'Transkriberingen görs på din dator. Sedan kan du rätta varje rad och exportera den som .srt.',
  transcription: 'Transkribering',
  enAttenteModele: 'Väntar på modellen…',
  enAttente: 'Väntar…',
  transcriptionPourcentage: 'Transkriberar… {percent} %',
  genererSousTitres: 'Skapa undertexter',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkribering aktiverad',
  activerTranscription: 'Aktivera transkribering',
  activerTranscriptionDescription:
    'Undertexterna skapas på din dator. Dina videor skickas aldrig ut på nätet.',
  continuerArrierePlan: 'Fortsätt i bakgrunden',
  annulerTelechargement: 'Avbryt hämtning',
  plusTard: 'Senare',
  telechargerTaille: 'Hämta ({size})',
  modeleUneFois:
    'Taligenkänningsmodellen Whisper (OpenAI, öppen källkod) hämtas en gång, sedan fungerar allt offline.',
  modeleLangue:
    'Språket identifieras automatiskt, undertexterna kan redigeras och exporteras som .srt.',
  modeleDuree: 'En video på 5 minuter transkriberas på några minuter, beroende på din dator.',
  telechargementModele: 'Hämtning av modellen',
  telechargementAvancement: 'Hämtar… {received} av {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video arkiverad', other: '{count} videor arkiverade' },
  videosDesarchivees: {
    one: 'Video tagen ur arkivet',
    other: '{count} videor tagna ur arkivet',
  },
  videosSupprimees: { one: 'Video raderad', other: '{count} videor raderade' },
  videoRenommee: 'Videon har bytt namn',
  videoDupliquee: 'Videon har duplicerats',
  fermer: 'Stäng',
  enregistrer: 'Spara',
  renommerVideo: 'Byt namn på video',
  titre: 'Titel',
  deplacerVersDossier: 'Flytta till en mapp',
  nbVideosADeplacer: { one: '{count} video', other: '{count} videor' },
  deplaceVers: 'Flyttad till ”{name}”',
  retireDuDossier: 'Borttagen från mappen',
  deplacer: 'Flytta',
  dossier: 'Mapp',
  aucunDossier: 'Ingen mapp',
  creerDossierDabord: 'Skapa först en mapp med ”Ny mapp”.',
  supprimerVideo: 'Radera ”{title}”?',
  supprimerVideos: { one: 'Radera {count} video?', other: 'Radera {count} videor?' },
  supprimerDescription:
    'Videon ligger kvar i papperskorgen i 30 dagar innan den raderas permanent.',
  nouveauDossier: 'Ny mapp',
  nomDossier: 'Mappnamn',
  creer: 'Skapa',
  dossierCree: 'Mappen har skapats',
} satisfies Catalog['composants']
