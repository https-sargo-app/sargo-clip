import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Ustawienia',
  ongletGeneral: 'Ogólne',
  ongletEnregistrement: 'Nagrywanie',
  ongletSousTitres: 'Napisy',
  ongletDonnees: 'Dane',
  ongletAPropos: 'Informacje',
  enregistrer: 'Zapisz',
  annuler: 'Anuluj',
  supprimer: 'Usuń',
  modificationsEnregistrees: 'Zapisano zmiany',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Język',
  langueOrdinateur: 'Język komputera',
  langueRedemarrage: 'Nowy język zostanie zastosowany po ponownym uruchomieniu Sargo Clip.',
  redemarrerMaintenant: 'Uruchom ponownie teraz',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Folder udostępniania',
  partageLead:
    'Synchronizowany folder (OneDrive, Google Drive, Dropbox, iCloud…), do którego polecenie „Wyślij do mojego folderu udostępniania” kopiuje filmy.',
  aucunDossier: 'Nie wybrano folderu.',
  changerDossier: 'Zmień folder…',
  choisirDossier: 'Wybierz folder…',
  retirer: 'Usuń',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Aktualizacje',
  majLead: 'Nowe wersje są publikowane na stronie projektu w serwisie GitHub.',
  majAuDemarrage: 'Sprawdzaj przy uruchamianiu',
  majAuDemarrageAide: 'Pobierany jest tylko numer najnowszej wersji; żadne dane nie są wysyłane.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Nagrywanie',
  recLead: 'Ustawienia stosowane do każdego nowego nagrania.',
  qualiteVideo: 'Jakość wideo',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: rozdzielczość ekranu, maks. 1440p. 4K daje większe pliki.',
  compteARebours: 'Odliczanie',
  compteAReboursAide: 'Trzy sekundy przed rozpoczęciem',
  inverserCamera: 'Odbij obraz kamery',
  inverserCameraAide: 'Odbicie lustrzane w dymku',
  sonOrdinateur: 'Dźwięk komputera',
  sonOrdinateurAide: 'Nagrywany razem z mikrofonem (filmy, muzyka, powiadomienia)',
  surlignerClics: 'Wyróżniaj kliknięcia',
  surlignerClicsAideMac:
    'W trybie Ekran lub Obszar. macOS prosi o uprawnienie „Monitorowanie wprowadzania”.',
  surlignerClicsAide: 'W trybie Ekran lub Obszar: czerwone kółko przy każdym kliknięciu',
  zoomClics: 'Zbliżenia na kliknięcia',
  zoomClicsAide: 'W trybie Ekran lub Obszar: zbliżenia proponowane podczas montażu',
  masquerIcones: 'Ukryj ikony na biurku',
  masquerIconesAide: 'Podczas nagrywania; wracają po zatrzymaniu',
  raccourcisTitre: 'Skróty klawiszowe',
  raccourciDemarrer: 'Rozpocznij / zatrzymaj',
  raccourciRepere: 'Dodaj znacznik (podczas nagrywania)',
  raccourciCapture: 'Zrzut ekranu',
  raccourciRechercher: 'Szukaj',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Napisy',
  sousTitresLead: 'Transkrypcja na tym komputerze, bez wysyłania dźwięku.',
  genererAuto: 'Generuj automatycznie',
  genererAutoAide: 'Zaraz po zakończeniu nagrania, gdy model jest zainstalowany',
  langueParlee: 'Język mówiony',
  detecter: 'Wykryj',
  langueFr: 'Francuski',
  langueEn: 'Angielski',
  langueEs: 'Hiszpański',
  langueDe: 'Niemiecki',
  langueIt: 'Włoski',
  languePt: 'Portugalski',
  langueNl: 'Niderlandzki',
  langueAr: 'Arabski',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Usunięto model transkrypcji',
  modeleTitre: 'Model transkrypcji',
  modeleLead: 'Whisper, pobierany raz, a potem używany offline.',
  modeleTelechargement: 'Pobieranie: {received} z {total}',
  modeleProgression: 'Pobieranie modelu',
  annulerTelechargement: 'Anuluj pobieranie',
  modeleInstalle: 'Zainstalowany · {size}',
  supprimerModele: 'Usuń model…',
  modeleNonInstalle: 'Niezainstalowany · {size} do pobrania',
  telechargerModele: 'Pobierz model',
  supprimerModeleTitre: 'Usunąć model transkrypcji?',
  supprimerModeleTexte:
    'Utworzone napisy zostaną zachowane. Aby transkrybować nowe filmy, trzeba będzie ponownie pobrać model ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Miejsce na dysku',
  stockageLead: 'Filmy pozostają na tym komputerze.',
  stockageUtilise: {
    one: 'Zajęte: {size} · {count} film',
    few: 'Zajęte: {size} · {count} filmy',
    many: 'Zajęte: {size} · {count} filmów',
    other: 'Zajęte: {size} · {count} filmu',
  },
  ouvrirDossier: 'Otwórz folder',
  conservationTitre: 'Przechowywanie',
  conservationLead:
    'Po tym czasie zarchiwizowane filmy trafiają do kosza, a 30 dni później są usuwane.',
  conservationLabel: 'Przechowywanie zarchiwizowanych filmów',
  conservation6Mois: '6 miesięcy',
  conservation1An: '1 rok',
  conservation2Ans: '2 lata',
  conservationJamais: 'Nigdy',

  // screens/reglages/Reglages.tsx — About
  version: 'Wersja {version}',
  licenceTexte:
    'Wolna i bezpłatna aplikacja udostępniana przez Sargo Digital na licencji Apache 2.0.',
  redemarrerInstaller: 'Uruchom ponownie i zainstaluj',
  ouvrirPageProjet: 'Otwórz stronę projektu',
  rechercherMaj: 'Sprawdź aktualizacje',
  licencesTitre: 'Licencje i kod źródłowy',
  licencesLead:
    'Sargo Clip korzysta z wolnego oprogramowania, m.in. Electron, FFmpeg (licencja GPL) i ONNX Runtime. Kod źródłowy aplikacji i FFmpeg jest dostępny.',
  voirLicences: 'Pokaż licencje',
  codeSource: 'Kod źródłowy',
  confidentialiteTitre: 'Prywatność',
  confidentialiteLead:
    'Bez konta i bez statystyk użycia. Filmy, transkrypcje i ustawienia pozostają na tym komputerze. Internet służy tylko do pobrania modelu transkrypcji (jeśli się zgodzisz) i do sprawdzania aktualizacji (można to wyłączyć).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Od uruchomienia nie sprawdzano aktualizacji.',
  majEtatRecherche: 'Wyszukiwanie nowej wersji…',
  majEtatAJour: 'Masz najnowszą wersję.',
  majEtatDisponible: 'Dostępna jest wersja {version}, pobieranie…',
  majEtatTelechargement: 'Pobieranie wersji {version}: {percent}%',
  majEtatPrete: 'Wersja {version} jest gotowa. Uruchom ponownie, aby ją zainstalować.',
  majEtatNonPrisEnCharge:
    'Automatyczne aktualizacje są dostępne w zainstalowanej aplikacji. Nowe wersje można pobrać ze strony projektu.',
} satisfies Catalog['reglages']
