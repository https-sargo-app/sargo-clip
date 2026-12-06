import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    one: '{count} zrzut ekranu',
    few: '{count} zrzuty ekranu',
    many: '{count} zrzutów ekranu',
    other: '{count} zrzutu ekranu',
  },
  nbAnnotations: {
    one: '{count} adnotacja',
    few: '{count} adnotacje',
    many: '{count} adnotacji',
    other: '{count} adnotacji',
  },
  captureSupprimee: 'Przeniesiono zrzut ekranu do kosza',
  aucuneCapture: 'Brak zrzutów ekranu',
  aucuneCaptureTexte:
    'Przechwyć fragment ekranu, dodaj adnotacje i udostępnij obraz jednym kliknięciem.',
  prendreCapture: 'Zrób zrzut ekranu',
  ouRaccourci: 'lub {keys}',
  supprimerCapture: 'Usuń „{title}”',
  supprimerCaptureTitre: 'Usunąć ten zrzut ekranu?',
  supprimerCaptureTexte: 'Obraz wraz z adnotacjami trafi do kosza na komputerze.',
  annuler: 'Anuluj',
  supprimer: 'Usuń',

  // screens/capture/Zone.tsx
  choisirZone: 'Wybierz obszar do przechwycenia',
  glisserZone: 'Przeciągnij, aby wybrać obszar',
  toutEcran: 'Cały ekran',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Wróć do zrzutów ekranu',
  imageCopiee: 'Skopiowano obraz do schowka',
  imageTelechargee: 'Pobrano obraz',
  telechargementEchoue: 'Pobieranie nie powiodło się.',
  echapRevenir: 'Esc, aby wrócić do edytora',
  quitter: 'Wyjdź',
  retourBibliotheque: 'Wróć do biblioteki',
  enregistrementEnCours: 'Zapisywanie…',
  enregistree: 'Zapisano',
  afficherDossier: 'Pokaż w folderze',
  telechargerPng: 'Pobierz .png',
  copierImage: 'Kopiuj obraz',
  outilsAnnotation: 'Narzędzia adnotacji',
  couleur: 'Kolor: {name}',
  annotations: 'Adnotacje',
  aucuneAnnotation:
    'Wybierz narzędzie po lewej i rysuj na obrazie. Rozmycie ukrywa poufne informacje.',
  supprimerAnnotation: 'Usuń adnotację „{title}”',
  transformerVideo: 'Zamień w film',
  transformerVideoTexte:
    'Omów ten zrzut ekranu na głos: Sargo Clip wyświetli obraz na pełnym ekranie i otworzy nagrywanie.',
  commenterVideo: 'Skomentuj w filmie',
  nouvelleCapture: 'Nowy zrzut ekranu',
  texteAnnotation: 'Tekst adnotacji',
  votreTexte: 'Twój tekst',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Nie można odczytać obrazu',
  canevasIndisponible: 'Kanwa niedostępna',
  exportImpossible: 'Nie można wyeksportować obrazu',
  bandeauInvitation: 'Pobierz za darmo: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Nie udało się rozpocząć nagrywania.',
  enregistrementInterrompu: 'Nagrywanie zostało przerwane.',
} satisfies Catalog['capture']
