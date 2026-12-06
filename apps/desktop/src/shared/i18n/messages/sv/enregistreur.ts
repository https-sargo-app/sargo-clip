import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Avbryt',
  termine: 'Klar',
  fermer: 'Stäng',
  camera: 'Kamera',
  apercuCamera: 'Kameraförhandsvisning',
  niveauMicro: 'Mikrofonnivå',
  notesOrateur: 'Talaranteckningar',
  couleurLibre: 'Egen färg',
  aucuneCamera: 'Ingen kamera hittades',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Områden att göra oskarpa',
  flouChoisirZones: 'Välj områden att göra oskarpa',
  zoneFloutee: 'Oskarpt område',
  retirerZoneFloutee: 'Ta bort oskarpt område {number}',
  flouMaximum: { one: 'Högst {count} område', other: 'Högst {count} områden' },
  flouConsigne: 'Dra för att välja områden att göra oskarpa',
  toutEffacer: 'Rensa allt',

  // Bubble.tsx
  bulleTitre: 'Kamerabubbla',
  afficherCamera: 'Visa kameran',
  tailleEtFormeBulle: 'Bubblans storlek och form',
  tailleBulle: 'Bubblans storlek',
  reglagesCamera: 'Kamerainställningar',
  fermerPanneauCamera: 'Stäng kamerainställningarna',
  forme: 'Form',
  filtre: 'Filter',
  arrierePlan: 'Bakgrund',
  aucunArrierePlan: 'Ingen bakgrund',
  flouLeger: 'Lätt oskärpa',
  flouFort: 'Stark oskärpa',
  fondGrisClair: 'Ljusgrå bakgrund',
  fondGris: 'Grå bakgrund',
  fondNoir: 'Svart bakgrund',
  imageArrierePlan: 'Bakgrundsbild…',
  preparationDetourage: 'Förbereder frilägging…',
  arrierePlansIndisponibles:
    'Bakgrunder är inte tillgängliga på den här datorn (grafikacceleration krävs).',
  effetMiroir: 'Spegelvänd',

  // CameraStage.tsx
  cameraSeule: 'Endast kamera',
  imageCamera: 'Kamerabild',
  quitterPleinEcran: 'Avsluta helskärm',
  pleinEcran: 'Helskärm',

  // Controls.tsx
  controlesEnregistrement: 'Inspelningskontroller',
  arreterEtTerminer: 'Stoppa och avsluta',
  reprendre: 'Fortsätt',
  pause: 'Paus',
  revenirEtRogner: 'Spola tillbaka och trimma',
  dureeEnregistree: 'Inspelad tid',
  microMuetDetail:
    'Inget ljud fångas upp: kontrollera att mikrofonen inte är avstängd eller urkopplad.',
  microMuet: 'Mikrofon avstängd?',
  ajouterRepere: 'Lägg till markör',
  ajouterRepereRaccourci: 'Lägg till markör ({keys})',
  repereAjoute: 'Markör {number} tillagd',
  dessinerEcran: 'Rita på skärmen',
  recommencer: 'Börja om',
  annulerEtSupprimer: 'Avbryt och radera',

  // Draw.tsx
  dessinEcran: 'Ritning på skärmen',
  outilsDessin: 'Ritverktyg',

  // Notes.tsx
  notes: 'Anteckningar',
  terminer: 'Klar',
  modifier: 'Redigera',
  fermerNotes: 'Stäng anteckningarna',
  texteNotes: 'Anteckningstext',
  notesExemple:
    '# Inledning\nSkriv dina anteckningar här. En rad som börjar med # blir en rubrik.',
  aucuneNote: 'Inga anteckningar. Välj ”Redigera” för att skriva dem.',
  pauseDefilement: 'Pausa rullningen',
  lancerDefilement: 'Starta rullningen',
  vitesse: 'Hastighet',
  vitesseDefilement: 'Rullningshastighet',

  // Ready.tsx
  videoPrete: 'Din video är klar',
  enregistreeLocalement: 'Sparad på den här datorn i MP4-format.',
  afficherDansDossier: 'Visa i mapp',
  ouvrirVideo: 'Öppna video',
  partager: 'Dela',
  refaireEnregistrement: 'Spela in igen',
  finalisation: 'Slutför videon…',
  conversionLocale: 'Konverterar till MP4 på den här datorn.',
  conversionVideo: 'Konvertering av video',

  // RecordZone.tsx
  choisirZone: 'Välj området att spela in',
  zoneConsigne: 'Dra för att välja området att spela in',

  // Studio.tsx
  fondStudio: 'Studiobakgrund',
  choisirFenetre: 'Välj fönstret att spela in',
  choisirFenetreNommee: 'Välj ”{name}”',
  enregistrerFenetreNommee: 'Spela in fönstret ”{name}”',
  fenetresOuvertes: 'Öppna fönster',
  rechercheFenetres: 'Söker efter fönster…',
  fenetreConsigne: 'Håll pekaren över ett fönster och klicka för att spela in det',
  fenetreChoisie: 'Valt fönster',

  // Trim.tsx
  secondesRognees: '{seconds} s trimmade',
  retablir: 'Återställ',
  reprendreEnregistrement: 'Fortsätt inspelningen',
  rognerFin: 'Trimma slutet av inspelningen',
  dureeARogner: 'Tid att trimma',
  quitter: 'Stäng',
  rognerResume: 'trimmas · kan återställas tills inspelningen avslutas',
  rogner: 'Trimma',
} satisfies Catalog['enregistreur']
