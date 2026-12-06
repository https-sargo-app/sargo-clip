import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Anulează',
  termine: 'Gata',
  fermer: 'Închide',
  camera: 'Cameră',
  apercuCamera: 'Previzualizare cameră',
  niveauMicro: 'Nivelul microfonului',
  notesOrateur: 'Notele vorbitorului',
  couleurLibre: 'Culoare personalizată',
  aucuneCamera: 'Nicio cameră detectată',
  pourcentage: '{value}%',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Zone de estompat',
  flouChoisirZones: 'Alegeți zonele de estompat',
  zoneFloutee: 'Zonă estompată',
  retirerZoneFloutee: 'Elimină zona estompată {number}',
  flouMaximum: {
    one: 'Cel mult {count} zonă',
    few: 'Cel mult {count} zone',
    other: 'Cel mult {count} de zone',
  },
  flouConsigne: 'Trageți pentru a alege zonele de estompat',
  toutEffacer: 'Șterge tot',

  // Bubble.tsx
  bulleTitre: 'Bula camerei',
  afficherCamera: 'Afișează camera',
  tailleEtFormeBulle: 'Dimensiunea și forma bulei',
  tailleBulle: 'Dimensiunea bulei',
  reglagesCamera: 'Setările camerei',
  fermerPanneauCamera: 'Închide panoul camerei',
  forme: 'Formă',
  filtre: 'Filtru',
  arrierePlan: 'Fundal',
  aucunArrierePlan: 'Fără fundal',
  flouLeger: 'Estompare ușoară',
  flouFort: 'Estompare puternică',
  fondGrisClair: 'Fundal gri deschis',
  fondGris: 'Fundal gri',
  fondNoir: 'Fundal negru',
  imageArrierePlan: 'Imagine de fundal…',
  preparationDetourage: 'Se pregătește separarea fundalului…',
  arrierePlansIndisponibles:
    'Fundalurile nu sunt disponibile pe acest computer (necesită accelerare grafică).',
  effetMiroir: 'Efect de oglindă',

  // CameraStage.tsx
  cameraSeule: 'Doar camera',
  imageCamera: 'Imaginea camerei',
  quitterPleinEcran: 'Ieși din ecran complet',
  pleinEcran: 'Ecran complet',

  // Controls.tsx
  controlesEnregistrement: 'Comenzi de înregistrare',
  arreterEtTerminer: 'Oprește și finalizează',
  reprendre: 'Reia',
  pause: 'Pauză',
  revenirEtRogner: 'Înapoi și decupează',
  dureeEnregistree: 'Durata înregistrată',
  microMuetDetail:
    'Nu se captează sunet: verificați dacă microfonul nu este dezactivat sau deconectat.',
  microMuet: 'Microfon fără sunet?',
  ajouterRepere: 'Adaugă un marcaj',
  ajouterRepereRaccourci: 'Adaugă un marcaj ({keys})',
  repereAjoute: 'Marcajul {number} a fost adăugat',
  dessinerEcran: 'Desenează pe ecran',
  recommencer: 'Reîncepe',
  annulerEtSupprimer: 'Anulează și șterge',

  // Draw.tsx
  dessinEcran: 'Desen pe ecran',
  outilsDessin: 'Instrumente de desen',

  // Notes.tsx
  notes: 'Note',
  terminer: 'Gata',
  modifier: 'Editează',
  fermerNotes: 'Închide notele',
  texteNotes: 'Textul notelor',
  notesExemple: '# Introducere\nScrieți notele aici. Un rând care începe cu # devine titlu.',
  aucuneNote: 'Nicio notă. Alegeți „Editează” pentru a le scrie.',
  pauseDefilement: 'Întrerupe derularea',
  lancerDefilement: 'Pornește derularea',
  vitesse: 'Viteză',
  vitesseDefilement: 'Viteza derulării',

  // Ready.tsx
  videoPrete: 'Videoclipul este gata',
  enregistreeLocalement: 'Salvat pe acest computer, în format MP4.',
  afficherDansDossier: 'Afișează în dosar',
  ouvrirVideo: 'Deschide videoclipul',
  partager: 'Partajează',
  refaireEnregistrement: 'Înregistrează din nou',
  finalisation: 'Se finalizează videoclipul…',
  conversionLocale: 'Conversie în MP4 pe acest computer.',
  conversionVideo: 'Conversia videoclipului',

  // RecordZone.tsx
  choisirZone: 'Alegeți zona de înregistrat',
  zoneConsigne: 'Trageți pentru a alege zona de înregistrat',

  // Studio.tsx
  fondStudio: 'Fundal de studio',
  choisirFenetre: 'Alegeți fereastra de înregistrat',
  choisirFenetreNommee: 'Alege „{name}”',
  enregistrerFenetreNommee: 'Înregistrează fereastra „{name}”',
  fenetresOuvertes: 'Ferestre deschise',
  rechercheFenetres: 'Se caută ferestrele…',
  fenetreConsigne: 'Treceți peste o fereastră, apoi faceți clic pentru a o înregistra',
  fenetreChoisie: 'Fereastră aleasă',

  // Trim.tsx
  secondesRognees: '{seconds} s decupate',
  retablir: 'Restabilește',
  reprendreEnregistrement: 'Reia înregistrarea',
  rognerFin: 'Decupează finalul înregistrării',
  dureeARogner: 'Durata de decupat',
  quitter: 'Ieși',
  rognerResume: 'vor fi decupate · recuperabile până la finalul înregistrării',
  rogner: 'Decupează',
} satisfies Catalog['enregistreur']
