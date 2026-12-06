import type { Catalog } from '../../types'

export default {
  maBibliotheque: 'Moja biblioteka',
  nouveauDossier: 'Nowy folder',
  nouvelleVideo: 'Nowy film',
  contenus: 'Zawartość',
  videos: 'Filmy',
  archives: 'Archiwum',
  capturesEcran: 'Zrzuty ekranu',
  corbeille: 'Kosz',
  nbVideos: {
    one: '{count} film',
    few: '{count} filmy',
    many: '{count} filmów',
    other: '{count} filmu',
  },
  videosImportees: {
    one: 'Zaimportowano film',
    few: 'Zaimportowano {count} filmy',
    many: 'Zaimportowano {count} filmów',
    other: 'Zaimportowano {count} filmu',
  },
  formatNonPrisEnCharge: 'Nieobsługiwany format: {fichiers}',
  dossiers: 'Foldery',
  filtrerParTag: 'Filtruj według tagu',
  toutesMesVideos: 'Wszystkie moje filmy',
  videArchivesTitre: 'Brak zarchiwizowanych filmów',
  videArchivesTexte:
    'Zarchiwizowane filmy są nadal dostępne przez link i nie zaśmiecają biblioteki.',
  videFiltreTitre: 'Nie znaleziono filmów',
  videFiltreTexte: 'Wypróbuj inny filtr lub inne wyszukiwanie.',
  videTitre: 'Na razie brak filmów',
  videTexte:
    'Nagrania pojawiają się tutaj zaraz po zakończeniu. Możesz też przeciągnąć plik wideo na tę stronę.',
  actionsGroupees: 'Akcje zbiorcze',
  selectionnees: {
    one: 'Zaznaczono: {count}',
    few: 'Zaznaczono: {count}',
    many: 'Zaznaczono: {count}',
    other: 'Zaznaczono: {count}',
  },
  deplacer: 'Przenieś',
  archiver: 'Archiwizuj',
  supprimer: 'Usuń',
  annulerSelection: 'Anuluj zaznaczenie',
} satisfies Catalog['bibliotheque']
