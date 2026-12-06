import type { Catalog } from '../../types'

export default {
  // VideoCard.tsx
  selectionnerVideo: 'Zaznacz „{title}”',
  actions: 'Akcje',
  actionsPour: 'Akcje dla „{title}”',
  partager: 'Udostępnij…',
  renommer: 'Zmień nazwę',
  deplacerVers: 'Przenieś do…',
  dupliquer: 'Duplikuj',
  afficherDansDossier: 'Pokaż w folderze',
  desarchiver: 'Przywróć z archiwum',
  archiver: 'Archiwizuj',
  supprimer: 'Usuń',

  // toast.tsx
  annulerToast: 'Cofnij',

  // TranscribePrompt.tsx, useVideoActions.tsx
  annuler: 'Anuluj',

  // captions.ts
  styleClassique: 'Klasyczny',
  styleContour: 'Kontur',
  styleMotAMot: 'Słowo po słowie',
  styleReseaux: 'Społecznościowy',
  styleMinimal: 'Minimalny',
  styleBandeau: 'Pasek',
  positionHaut: 'Góra',
  positionMilieu: 'Środek',
  positionBas: 'Dół',

  // TranscribePrompt.tsx
  pasDeSousTitres: 'Brak napisów',
  transcriptionLocale:
    'Transkrypcja odbywa się na twoim komputerze. Potem możesz poprawić każdy wiersz i wyeksportować napisy do .srt.',
  transcription: 'Transkrypcja',
  enAttenteModele: 'Oczekiwanie na model…',
  enAttente: 'Oczekiwanie…',
  transcriptionPourcentage: 'Transkrypcja… {percent}%',
  genererSousTitres: 'Generuj napisy',

  // ModelDialog.tsx
  transcriptionActivee: 'Włączono transkrypcję',
  activerTranscription: 'Włącz transkrypcję',
  activerTranscriptionDescription:
    'Napisy powstają na twoim komputerze. Filmy nigdy nie są wysyłane do internetu.',
  continuerArrierePlan: 'Kontynuuj w tle',
  annulerTelechargement: 'Anuluj pobieranie',
  plusTard: 'Później',
  telechargerTaille: 'Pobierz ({size})',
  modeleUneFois:
    'Model rozpoznawania mowy Whisper (OpenAI, open source) jest pobierany tylko raz, a potem wszystko działa offline.',
  modeleLangue: 'Język wykrywany automatycznie, napisy można edytować i eksportować do .srt.',
  modeleDuree: 'Transkrypcja 5-minutowego filmu trwa kilka minut, zależnie od komputera.',
  telechargementModele: 'Pobieranie modelu',
  telechargementAvancement: 'Pobieranie… {received} z {total}',

  // useVideoActions.tsx
  videosArchivees: {
    one: 'Zarchiwizowano film',
    few: 'Zarchiwizowano {count} filmy',
    many: 'Zarchiwizowano {count} filmów',
    other: 'Zarchiwizowano {count} filmu',
  },
  videosDesarchivees: {
    one: 'Przywrócono film z archiwum',
    few: 'Przywrócono z archiwum {count} filmy',
    many: 'Przywrócono z archiwum {count} filmów',
    other: 'Przywrócono z archiwum {count} filmu',
  },
  videosSupprimees: {
    one: 'Usunięto film',
    few: 'Usunięto {count} filmy',
    many: 'Usunięto {count} filmów',
    other: 'Usunięto {count} filmu',
  },
  videoRenommee: 'Zmieniono nazwę filmu',
  videoDupliquee: 'Zduplikowano film',
  fermer: 'Zamknij',
  enregistrer: 'Zapisz',
  renommerVideo: 'Zmień nazwę filmu',
  titre: 'Tytuł',
  deplacerVersDossier: 'Przenieś do folderu',
  nbVideosADeplacer: {
    one: '{count} film',
    few: '{count} filmy',
    many: '{count} filmów',
    other: '{count} filmu',
  },
  deplaceVers: 'Przeniesiono do „{name}”',
  retireDuDossier: 'Usunięto z folderu',
  deplacer: 'Przenieś',
  dossier: 'Folder',
  aucunDossier: 'Brak folderu',
  creerDossierDabord: 'Najpierw utwórz folder przyciskiem „Nowy folder”.',
  supprimerVideo: 'Usunąć „{title}”?',
  supprimerVideos: {
    one: 'Usunąć {count} film?',
    few: 'Usunąć {count} filmy?',
    many: 'Usunąć {count} filmów?',
    other: 'Usunąć {count} filmu?',
  },
  supprimerDescription: 'Film pozostaje w koszu przez 30 dni, a potem jest trwale usuwany.',
  nouveauDossier: 'Nowy folder',
  nomDossier: 'Nazwa folderu',
  creer: 'Utwórz',
  dossierCree: 'Utworzono folder',
} satisfies Catalog['composants']
