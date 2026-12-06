import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Annuleren',
  termine: 'Klaar',
  fermer: 'Sluiten',
  camera: 'Camera',
  apercuCamera: 'Cameravoorvertoning',
  niveauMicro: 'Microfoonniveau',
  notesOrateur: 'Sprekersnotities',
  couleurLibre: 'Aangepaste kleur',
  aucuneCamera: 'Geen camera gevonden',
  pourcentage: '{value}%',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Te vervagen gebieden',
  flouChoisirZones: 'Kies de te vervagen gebieden',
  zoneFloutee: 'Vervaagd gebied',
  retirerZoneFloutee: 'Vervaagd gebied {number} verwijderen',
  flouMaximum: { one: 'Maximaal {count} gebied', other: 'Maximaal {count} gebieden' },
  flouConsigne: 'Sleep om de te vervagen gebieden te kiezen',
  toutEffacer: 'Alles wissen',

  // Bubble.tsx
  bulleTitre: 'Camerabubbel',
  afficherCamera: 'Camera tonen',
  tailleEtFormeBulle: 'Grootte en vorm van de bubbel',
  tailleBulle: 'Grootte van de bubbel',
  reglagesCamera: 'Camera-instellingen',
  fermerPanneauCamera: 'Camera-instellingen sluiten',
  forme: 'Vorm',
  filtre: 'Filter',
  arrierePlan: 'Achtergrond',
  aucunArrierePlan: 'Geen achtergrond',
  flouLeger: 'Licht vervaagd',
  flouFort: 'Sterk vervaagd',
  fondGrisClair: 'Lichtgrijze achtergrond',
  fondGris: 'Grijze achtergrond',
  fondNoir: 'Zwarte achtergrond',
  imageArrierePlan: 'Achtergrondafbeelding…',
  preparationDetourage: 'Uitsnijden voorbereiden…',
  arrierePlansIndisponibles:
    'Achtergronden zijn niet beschikbaar op deze computer (grafische versnelling vereist).',
  effetMiroir: 'Spiegelen',

  // CameraStage.tsx
  cameraSeule: 'Alleen camera',
  imageCamera: 'Camerabeeld',
  quitterPleinEcran: 'Volledig scherm sluiten',
  pleinEcran: 'Volledig scherm',

  // Controls.tsx
  controlesEnregistrement: 'Opnameknoppen',
  arreterEtTerminer: 'Stoppen en afronden',
  reprendre: 'Hervatten',
  pause: 'Pauze',
  revenirEtRogner: 'Terugspoelen en inkorten',
  dureeEnregistree: 'Opgenomen duur',
  microMuetDetail:
    'Geen geluid gedetecteerd: controleer of je microfoon niet gedempt of losgekoppeld is.',
  microMuet: 'Microfoon gedempt?',
  ajouterRepere: 'Markering toevoegen',
  ajouterRepereRaccourci: 'Markering toevoegen ({keys})',
  repereAjoute: 'Markering {number} toegevoegd',
  dessinerEcran: 'Tekenen op scherm',
  recommencer: 'Opnieuw beginnen',
  annulerEtSupprimer: 'Annuleren en verwijderen',

  // Draw.tsx
  dessinEcran: 'Schermtekening',
  outilsDessin: 'Tekentools',

  // Notes.tsx
  notes: 'Notities',
  terminer: 'Klaar',
  modifier: 'Bewerken',
  fermerNotes: 'Notities sluiten',
  texteNotes: 'Tekst van notities',
  notesExemple: '# Inleiding\nSchrijf hier je notities. Een regel die met # begint, wordt een kop.',
  aucuneNote: 'Geen notities. Kies “Bewerken” om ze te schrijven.',
  pauseDefilement: 'Scrollen pauzeren',
  lancerDefilement: 'Scrollen starten',
  vitesse: 'Snelheid',
  vitesseDefilement: 'Scrolsnelheid',

  // Ready.tsx
  videoPrete: 'Je video is klaar',
  enregistreeLocalement: 'Opgeslagen op deze computer als MP4.',
  afficherDansDossier: 'Tonen in map',
  ouvrirVideo: 'Video openen',
  partager: 'Delen',
  refaireEnregistrement: 'Opnieuw opnemen',
  finalisation: 'Video afronden…',
  conversionLocale: 'Omzetten naar MP4 op deze computer.',
  conversionVideo: 'Video omzetten',

  // RecordZone.tsx
  choisirZone: 'Kies het op te nemen gebied',
  zoneConsigne: 'Sleep om het op te nemen gebied te kiezen',

  // Studio.tsx
  fondStudio: 'Studioachtergrond',
  choisirFenetre: 'Kies het op te nemen venster',
  choisirFenetreNommee: '“{name}” kiezen',
  enregistrerFenetreNommee: 'Venster “{name}” opnemen',
  fenetresOuvertes: 'Geopende vensters',
  rechercheFenetres: 'Vensters zoeken…',
  fenetreConsigne: 'Beweeg over een venster en klik om het op te nemen',
  fenetreChoisie: 'Gekozen venster',

  // Trim.tsx
  secondesRognees: '{seconds} s ingekort',
  retablir: 'Herstellen',
  reprendreEnregistrement: 'Opname hervatten',
  rognerFin: 'Einde van de opname inkorten',
  dureeARogner: 'In te korten duur',
  quitter: 'Sluiten',
  rognerResume: 'worden ingekort · herstelbaar tot het einde van de opname',
  rogner: 'Inkorten',
} satisfies Catalog['enregistreur']
