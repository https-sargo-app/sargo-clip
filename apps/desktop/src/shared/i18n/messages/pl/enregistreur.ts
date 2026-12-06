import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Anuluj',
  termine: 'Gotowe',
  fermer: 'Zamknij',
  camera: 'Kamera',
  apercuCamera: 'Podgląd kamery',
  niveauMicro: 'Poziom mikrofonu',
  notesOrateur: 'Notatki prelegenta',
  couleurLibre: 'Własny kolor',
  aucuneCamera: 'Nie wykryto kamery',
  pourcentage: '{value}%',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Obszary do rozmycia',
  flouChoisirZones: 'Wybierz obszary do rozmycia',
  zoneFloutee: 'Rozmyty obszar',
  retirerZoneFloutee: 'Usuń rozmyty obszar {number}',
  flouMaximum: {
    one: 'Maks. {count} obszar',
    few: 'Maks. {count} obszary',
    many: 'Maks. {count} obszarów',
    other: 'Maks. {count} obszaru',
  },
  flouConsigne: 'Przeciągnij, aby wybrać obszary do rozmycia',
  toutEffacer: 'Wyczyść wszystko',

  // Bubble.tsx
  bulleTitre: 'Dymek kamery',
  afficherCamera: 'Pokaż kamerę',
  tailleEtFormeBulle: 'Rozmiar i kształt dymka',
  tailleBulle: 'Rozmiar dymka',
  reglagesCamera: 'Ustawienia kamery',
  fermerPanneauCamera: 'Zamknij panel kamery',
  forme: 'Kształt',
  filtre: 'Filtr',
  arrierePlan: 'Tło',
  aucunArrierePlan: 'Bez tła',
  flouLeger: 'Lekkie rozmycie',
  flouFort: 'Mocne rozmycie',
  fondGrisClair: 'Jasnoszare tło',
  fondGris: 'Szare tło',
  fondNoir: 'Czarne tło',
  imageArrierePlan: 'Obraz tła…',
  preparationDetourage: 'Przygotowywanie usuwania tła…',
  arrierePlansIndisponibles:
    'Tła nie są dostępne na tym komputerze (wymagana akceleracja grafiki).',
  effetMiroir: 'Odbicie lustrzane',

  // CameraStage.tsx
  cameraSeule: 'Tylko kamera',
  imageCamera: 'Obraz z kamery',
  quitterPleinEcran: 'Zamknij pełny ekran',
  pleinEcran: 'Pełny ekran',

  // Controls.tsx
  controlesEnregistrement: 'Sterowanie nagrywaniem',
  arreterEtTerminer: 'Zatrzymaj i zakończ',
  reprendre: 'Wznów',
  pause: 'Wstrzymaj',
  revenirEtRogner: 'Cofnij i przytnij',
  dureeEnregistree: 'Nagrany czas',
  microMuetDetail: 'Brak dźwięku: sprawdź, czy mikrofon nie jest wyciszony lub odłączony.',
  microMuet: 'Mikrofon wyciszony?',
  ajouterRepere: 'Dodaj znacznik',
  ajouterRepereRaccourci: 'Dodaj znacznik ({keys})',
  repereAjoute: 'Dodano znacznik {number}',
  dessinerEcran: 'Rysuj na ekranie',
  recommencer: 'Zacznij od nowa',
  annulerEtSupprimer: 'Anuluj i usuń',

  // Draw.tsx
  dessinEcran: 'Rysowanie na ekranie',
  outilsDessin: 'Narzędzia rysowania',

  // Notes.tsx
  notes: 'Notatki',
  terminer: 'Gotowe',
  modifier: 'Edytuj',
  fermerNotes: 'Zamknij notatki',
  texteNotes: 'Tekst notatek',
  notesExemple:
    '# Wprowadzenie\nTu wpisz swoje notatki. Wiersz zaczynający się od # staje się nagłówkiem.',
  aucuneNote: 'Brak notatek. Wybierz „Edytuj”, aby je napisać.',
  pauseDefilement: 'Wstrzymaj przewijanie',
  lancerDefilement: 'Uruchom przewijanie',
  vitesse: 'Szybkość',
  vitesseDefilement: 'Szybkość przewijania',

  // Ready.tsx
  videoPrete: 'Twój film jest gotowy',
  enregistreeLocalement: 'Zapisano na tym komputerze w formacie MP4.',
  afficherDansDossier: 'Pokaż w folderze',
  ouvrirVideo: 'Otwórz film',
  partager: 'Udostępnij',
  refaireEnregistrement: 'Nagraj ponownie',
  finalisation: 'Finalizowanie filmu…',
  conversionLocale: 'Konwersja do MP4 na tym komputerze.',
  conversionVideo: 'Konwersja filmu',

  // RecordZone.tsx
  choisirZone: 'Wybierz obszar do nagrania',
  zoneConsigne: 'Przeciągnij, aby wybrać obszar do nagrania',

  // Studio.tsx
  fondStudio: 'Tło studia',
  choisirFenetre: 'Wybierz okno do nagrania',
  choisirFenetreNommee: 'Wybierz „{name}”',
  enregistrerFenetreNommee: 'Nagraj okno „{name}”',
  fenetresOuvertes: 'Otwarte okna',
  rechercheFenetres: 'Wyszukiwanie okien…',
  fenetreConsigne: 'Najedź na okno, a potem kliknij, aby je nagrać',
  fenetreChoisie: 'Wybrane okno',

  // Trim.tsx
  secondesRognees: 'Przycięto {seconds} s',
  retablir: 'Przywróć',
  reprendreEnregistrement: 'Wznów nagrywanie',
  rognerFin: 'Przytnij koniec nagrania',
  dureeARogner: 'Czas do przycięcia',
  quitter: 'Zamknij',
  rognerResume: 'do przycięcia · możesz je przywrócić do końca nagrywania',
  rogner: 'Przytnij',
} satisfies Catalog['enregistreur']
