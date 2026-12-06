import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Odustani',
  termine: 'Gotovo',
  fermer: 'Zatvori',
  camera: 'Kamera',
  apercuCamera: 'Pregled kamere',
  niveauMicro: 'Razina mikrofona',
  notesOrateur: 'Bilješke govornika',
  couleurLibre: 'Prilagođena boja',
  aucuneCamera: 'Nije pronađena kamera',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Područja za zamućenje',
  flouChoisirZones: 'Odaberite područja za zamućenje',
  zoneFloutee: 'Zamućeno područje',
  retirerZoneFloutee: 'Ukloni zamućeno područje {number}',
  flouMaximum: {
    one: 'Najviše {count} područje',
    few: 'Najviše {count} područja',
    other: 'Najviše {count} područja',
  },
  flouConsigne: 'Povucite da biste odabrali područja za zamućenje',
  toutEffacer: 'Izbriši sve',

  // Bubble.tsx
  bulleTitre: 'Oblačić kamere',
  afficherCamera: 'Prikaži kameru',
  tailleEtFormeBulle: 'Veličina i oblik oblačića',
  tailleBulle: 'Veličina oblačića',
  reglagesCamera: 'Postavke kamere',
  fermerPanneauCamera: 'Zatvori postavke kamere',
  forme: 'Oblik',
  filtre: 'Filtar',
  arrierePlan: 'Pozadina',
  aucunArrierePlan: 'Bez pozadine',
  flouLeger: 'Blago zamućenje',
  flouFort: 'Jako zamućenje',
  fondGrisClair: 'Svijetlosiva pozadina',
  fondGris: 'Siva pozadina',
  fondNoir: 'Crna pozadina',
  imageArrierePlan: 'Slika pozadine…',
  preparationDetourage: 'Priprema uklanjanja pozadine…',
  arrierePlansIndisponibles:
    'Pozadine nisu dostupne na ovom računalu (potrebno je grafičko ubrzanje).',
  effetMiroir: 'Zrcalni prikaz',

  // CameraStage.tsx
  cameraSeule: 'Samo kamera',
  imageCamera: 'Slika kamere',
  quitterPleinEcran: 'Izađi iz cijelog zaslona',
  pleinEcran: 'Cijeli zaslon',

  // Controls.tsx
  controlesEnregistrement: 'Kontrole snimanja',
  arreterEtTerminer: 'Zaustavi i završi',
  reprendre: 'Nastavi',
  pause: 'Pauza',
  revenirEtRogner: 'Premotaj i skrati',
  dureeEnregistree: 'Snimljeno vrijeme',
  microMuetDetail: 'Nema zvuka: provjerite je li mikrofon isključen ili iskopčan.',
  microMuet: 'Mikrofon isključen?',
  ajouterRepere: 'Dodaj marker',
  ajouterRepereRaccourci: 'Dodaj marker ({keys})',
  repereAjoute: 'Marker {number} dodan',
  dessinerEcran: 'Crtaj po zaslonu',
  recommencer: 'Počni ispočetka',
  annulerEtSupprimer: 'Odustani i izbriši',

  // Draw.tsx
  dessinEcran: 'Crtanje po zaslonu',
  outilsDessin: 'Alati za crtanje',

  // Notes.tsx
  notes: 'Bilješke',
  terminer: 'Gotovo',
  modifier: 'Uredi',
  fermerNotes: 'Zatvori bilješke',
  texteNotes: 'Tekst bilježaka',
  notesExemple: '# Uvod\nOvdje napišite bilješke. Redak koji počinje s # postaje naslov.',
  aucuneNote: 'Nema bilježaka. Odaberite „Uredi“ da biste ih napisali.',
  pauseDefilement: 'Pauziraj pomicanje',
  lancerDefilement: 'Pokreni pomicanje',
  vitesse: 'Brzina',
  vitesseDefilement: 'Brzina pomicanja',

  // Ready.tsx
  videoPrete: 'Vaš je videozapis spreman',
  enregistreeLocalement: 'Spremljeno na ovo računalo u formatu MP4.',
  afficherDansDossier: 'Prikaži u mapi',
  ouvrirVideo: 'Otvori videozapis',
  partager: 'Dijeli',
  refaireEnregistrement: 'Snimi ponovno',
  finalisation: 'Dovršavanje videozapisa…',
  conversionLocale: 'Pretvaranje u MP4 na ovom računalu.',
  conversionVideo: 'Pretvaranje videozapisa',

  // RecordZone.tsx
  choisirZone: 'Odaberite područje za snimanje',
  zoneConsigne: 'Povucite da biste odabrali područje za snimanje',

  // Studio.tsx
  fondStudio: 'Pozadina studija',
  choisirFenetre: 'Odaberite prozor za snimanje',
  choisirFenetreNommee: 'Odaberi „{name}“',
  enregistrerFenetreNommee: 'Snimi prozor „{name}“',
  fenetresOuvertes: 'Otvoreni prozori',
  rechercheFenetres: 'Traženje prozora…',
  fenetreConsigne: 'Postavite pokazivač iznad prozora, a zatim kliknite da biste ga snimili',
  fenetreChoisie: 'Odabrani prozor',

  // Trim.tsx
  secondesRognees: 'Skraćeno {seconds} s',
  retablir: 'Vrati',
  reprendreEnregistrement: 'Nastavi snimanje',
  rognerFin: 'Skrati kraj snimke',
  dureeARogner: 'Trajanje za skraćivanje',
  quitter: 'Zatvori',
  rognerResume: 'bit će skraćeno · može se vratiti do kraja snimanja',
  rogner: 'Skrati',
} satisfies Catalog['enregistreur']
