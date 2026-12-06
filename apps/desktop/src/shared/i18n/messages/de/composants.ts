import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: '„{title}“ auswählen',
  actions: 'Aktionen',
  actionsPour: 'Aktionen für „{title}“',
  partager: 'Teilen…',
  renommer: 'Umbenennen',
  deplacerVers: 'Verschieben nach…',
  dupliquer: 'Duplizieren',
  afficherDansDossier: 'Im Ordner zeigen',
  desarchiver: 'Aus Archiv holen',
  archiver: 'Archivieren',
  supprimer: 'Löschen',

  // toast.tsx
  annulerToast: 'Rückgängig',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Abbrechen',

  // captions.ts
  styleClassique: 'Klassisch',
  styleContour: 'Kontur',
  styleMotAMot: 'Wort für Wort',
  styleReseaux: 'Social Media',
  styleMinimal: 'Minimal',
  styleBandeau: 'Banner',
  positionHaut: 'Oben',
  positionMilieu: 'Mitte',
  positionBas: 'Unten',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Noch keine Untertitel',
  transcriptionLocale:
    'Die Transkription erfolgt auf Ihrem Computer. Danach können Sie jede Zeile korrigieren und als .srt exportieren.',
  transcription: 'Transkription',
  enAttenteModele: 'Warten auf das Modell…',
  enAttente: 'Warten…',
  transcriptionPourcentage: 'Transkription… {percent} %',
  genererSousTitres: 'Untertitel erstellen',

  // ModelDialog.tsx
  transcriptionActivee: 'Transkription aktiviert',
  activerTranscription: 'Transkription aktivieren',
  activerTranscriptionDescription:
    'Die Untertitel werden auf Ihrem Computer erstellt. Ihre Videos werden nie ins Internet gesendet.',
  continuerArrierePlan: 'Im Hintergrund fortsetzen',
  annulerTelechargement: 'Download abbrechen',
  plusTard: 'Später',
  telechargerTaille: 'Herunterladen ({size})',
  modeleUneFois:
    'Das Spracherkennungsmodell Whisper (OpenAI, Open Source) wird einmalig heruntergeladen, danach funktioniert alles offline.',
  modeleLangue:
    'Sprache wird automatisch erkannt, Untertitel sind bearbeitbar und als .srt exportierbar.',
  modeleDuree: 'Ein 5-minütiges Video wird je nach Computer in wenigen Minuten transkribiert.',
  telechargementModele: 'Download des Modells',
  telechargementAvancement: 'Download… {received} von {total}',

  // useVideoActions.tsx
  videosArchivees: { one: 'Video archiviert', other: '{count} Videos archiviert' },
  videosDesarchivees: { one: 'Video aus Archiv geholt', other: '{count} Videos aus Archiv geholt' },
  videosSupprimees: { one: 'Video gelöscht', other: '{count} Videos gelöscht' },
  videoRenommee: 'Video umbenannt',
  videoDupliquee: 'Video dupliziert',
  fermer: 'Schließen',
  enregistrer: 'Speichern',
  renommerVideo: 'Video umbenennen',
  titre: 'Titel',
  deplacerVersDossier: 'In einen Ordner verschieben',
  nbVideosADeplacer: { one: '{count} Video', other: '{count} Videos' },
  deplaceVers: 'Nach „{name}“ verschoben',
  retireDuDossier: 'Aus dem Ordner entfernt',
  deplacer: 'Verschieben',
  dossier: 'Ordner',
  aucunDossier: 'Kein Ordner',
  creerDossierDabord: 'Erstellen Sie zuerst einen Ordner mit „Neuer Ordner“.',
  supprimerVideo: '„{title}“ löschen?',
  supprimerVideos: { one: '{count} Video löschen?', other: '{count} Videos löschen?' },
  supprimerDescription: 'Das Video bleibt 30 Tage im Papierkorb, bevor es endgültig gelöscht wird.',
  nouveauDossier: 'Neuer Ordner',
  nomDossier: 'Ordnername',
  creer: 'Erstellen',
  dossierCree: 'Ordner erstellt',
} satisfies Catalog['composants']
