import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '“{title}” selecteren',
  actions: 'Acties',
  actionsPour: 'Acties voor “{title}”',
  partager: 'Delen…',
  renommer: 'Naam wijzigen',
  deplacerVers: 'Verplaatsen naar…',
  dupliquer: 'Dupliceren',
  afficherDansDossier: 'Tonen in map',
  desarchiver: 'Uit archief halen',
  archiver: 'Archiveren',
  supprimer: 'Verwijderen',

  // toast.tsx
  annulerToast: 'Ongedaan maken',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Annuleren',

  // captions.ts
  styleClassique: 'Klassiek',
  styleContour: 'Contour',
  styleMotAMot: 'Woord voor woord',
  styleReseaux: 'Social media',
  styleMinimal: 'Minimaal',
  styleBandeau: 'Banner',
  positionHaut: 'Boven',
  positionMilieu: 'Midden',
  positionBas: 'Onder',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Nog geen ondertitels',
  transcriptionLocale:
    'De transcriptie gebeurt op je computer. Daarna kun je elke regel corrigeren en als .srt exporteren.',
  transcription: 'Transcriptie',
  enAttenteModele: 'Wachten op het model…',
  enAttente: 'Wachten…',
  transcriptionPourcentage: 'Transcriberen… {percent}%',
  genererSousTitres: 'Ondertitels maken',

  // ModelDialog.tsx
  transcriptionActivee: 'Transcriptie ingeschakeld',
  activerTranscription: 'Transcriptie inschakelen',
  activerTranscriptionDescription:
    'De ondertitels worden op je computer gemaakt. Je video’s worden nooit online verstuurd.',
  continuerArrierePlan: 'Doorgaan op achtergrond',
  annulerTelechargement: 'Download annuleren',
  plusTard: 'Later',
  telechargerTaille: 'Downloaden ({size})',
  modeleUneFois:
    'Het spraakherkenningsmodel Whisper (OpenAI, open source) wordt één keer gedownload, daarna werkt alles offline.',
  modeleLangue:
    'Taal wordt automatisch herkend; ondertitels zijn te bewerken en als .srt te exporteren.',
  modeleDuree:
    'Een video van 5 minuten wordt in een paar minuten getranscribeerd, afhankelijk van je computer.',
  telechargementModele: 'Model downloaden',
  telechargementAvancement: 'Downloaden… {received} van {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video gearchiveerd', other: '{count} video’s gearchiveerd' },
  videosDesarchivees: {
    one: 'Video uit archief gehaald',
    other: '{count} video’s uit archief gehaald',
  },
  videosSupprimees: { one: 'Video verwijderd', other: '{count} video’s verwijderd' },
  videoRenommee: 'Naam van video gewijzigd',
  videoDupliquee: 'Video gedupliceerd',
  fermer: 'Sluiten',
  enregistrer: 'Opslaan',
  renommerVideo: 'Naam van video wijzigen',
  titre: 'Titel',
  deplacerVersDossier: 'Naar een map verplaatsen',
  nbVideosADeplacer: { one: '{count} video', other: '{count} video’s' },
  deplaceVers: 'Verplaatst naar “{name}”',
  retireDuDossier: 'Uit map verwijderd',
  deplacer: 'Verplaatsen',
  dossier: 'Map',
  aucunDossier: 'Geen map',
  creerDossierDabord: 'Maak eerst een map met “Nieuwe map”.',
  supprimerVideo: '“{title}” verwijderen?',
  supprimerVideos: { one: '{count} video verwijderen?', other: '{count} video’s verwijderen?' },
  supprimerDescription:
    'De video blijft 30 dagen in de prullenmand voordat hij definitief wordt gewist.',
  nouveauDossier: 'Nieuwe map',
  nomDossier: 'Mapnaam',
  creer: 'Aanmaken',
  dossierCree: 'Map aangemaakt',
} satisfies Catalog['composants']
