import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Avbryt',
  termine: 'Ferdig',
  fermer: 'Lukk',
  camera: 'Kamera',
  apercuCamera: 'Forhåndsvisning av kamera',
  niveauMicro: 'Mikrofonnivå',
  notesOrateur: 'Talernotater',
  couleurLibre: 'Egendefinert farge',
  aucuneCamera: 'Fant ikke noe kamera',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Områder som skal sløres',
  flouChoisirZones: 'Velg områder som skal sløres',
  zoneFloutee: 'Sløret område',
  retirerZoneFloutee: 'Fjern sløret område {number}',
  flouMaximum: { one: 'Høyst {count} område', other: 'Høyst {count} områder' },
  flouConsigne: 'Dra for å velge områdene som skal sløres',
  toutEffacer: 'Fjern alt',

  // Bubble.tsx
  bulleTitre: 'Kameraboble',
  afficherCamera: 'Vis kamera',
  tailleEtFormeBulle: 'Størrelse og form på boblen',
  tailleBulle: 'Boblestørrelse',
  reglagesCamera: 'Kamerainnstillinger',
  fermerPanneauCamera: 'Lukk kamerapanelet',
  forme: 'Form',
  filtre: 'Filter',
  arrierePlan: 'Bakgrunn',
  aucunArrierePlan: 'Ingen bakgrunn',
  flouLeger: 'Lett sløring',
  flouFort: 'Kraftig sløring',
  fondGrisClair: 'Lysegrå bakgrunn',
  fondGris: 'Grå bakgrunn',
  fondNoir: 'Svart bakgrunn',
  imageArrierePlan: 'Bakgrunnsbilde …',
  preparationDetourage: 'Klargjør fjerning av bakgrunn …',
  arrierePlansIndisponibles:
    'Bakgrunner er ikke tilgjengelige på denne datamaskinen (krever grafikkakselerasjon).',
  effetMiroir: 'Speilvend',

  // CameraStage.tsx
  cameraSeule: 'Bare kamera',
  imageCamera: 'Kamerabilde',
  quitterPleinEcran: 'Avslutt fullskjerm',
  pleinEcran: 'Fullskjerm',

  // Controls.tsx
  controlesEnregistrement: 'Opptakskontroller',
  arreterEtTerminer: 'Stopp og fullfør',
  reprendre: 'Fortsett',
  pause: 'Pause',
  revenirEtRogner: 'Spol tilbake og trim',
  dureeEnregistree: 'Opptakstid',
  microMuetDetail: 'Ingen lyd fanget opp: sjekk at mikrofonen ikke er dempet eller koblet fra.',
  microMuet: 'Mikrofon dempet?',
  ajouterRepere: 'Legg til markør',
  ajouterRepereRaccourci: 'Legg til markør ({keys})',
  repereAjoute: 'Markør {number} lagt til',
  dessinerEcran: 'Tegn på skjermen',
  recommencer: 'Start på nytt',
  annulerEtSupprimer: 'Avbryt og slett',

  // Draw.tsx
  dessinEcran: 'Tegning på skjermen',
  outilsDessin: 'Tegneverktøy',

  // Notes.tsx
  notes: 'Notater',
  terminer: 'Ferdig',
  modifier: 'Rediger',
  fermerNotes: 'Lukk notatene',
  texteNotes: 'Notattekst',
  notesExemple:
    '# Introduksjon\nSkriv notatene dine her. En linje som begynner med # blir en overskrift.',
  aucuneNote: 'Ingen notater. Velg «Rediger» for å skrive dem.',
  pauseDefilement: 'Sett rullingen på pause',
  lancerDefilement: 'Start rullingen',
  vitesse: 'Hastighet',
  vitesseDefilement: 'Rullehastighet',

  // Ready.tsx
  videoPrete: 'Videoen din er klar',
  enregistreeLocalement: 'Lagret på denne datamaskinen i MP4-format.',
  afficherDansDossier: 'Vis i mappe',
  ouvrirVideo: 'Åpne videoen',
  partager: 'Del',
  refaireEnregistrement: 'Ta opp på nytt',
  finalisation: 'Fullfører videoen …',
  conversionLocale: 'Konverterer til MP4 på denne datamaskinen.',
  conversionVideo: 'Videokonvertering',

  // RecordZone.tsx
  choisirZone: 'Velg området som skal tas opp',
  zoneConsigne: 'Dra for å velge området som skal tas opp',

  // Studio.tsx
  fondStudio: 'Studiobakgrunn',
  choisirFenetre: 'Velg vinduet som skal tas opp',
  choisirFenetreNommee: 'Velg «{name}»',
  enregistrerFenetreNommee: 'Ta opp vinduet «{name}»',
  fenetresOuvertes: 'Åpne vinduer',
  rechercheFenetres: 'Søker etter vinduer …',
  fenetreConsigne: 'Hold pekeren over et vindu, og klikk for å ta det opp',
  fenetreChoisie: 'Valgt vindu',

  // Trim.tsx
  secondesRognees: '{seconds} s trimmet',
  retablir: 'Gjenopprett',
  reprendreEnregistrement: 'Fortsett opptaket',
  rognerFin: 'Trim slutten av opptaket',
  dureeARogner: 'Varighet som skal trimmes',
  quitter: 'Lukk',
  rognerResume: 'trimmes · kan gjenopprettes til opptaket avsluttes',
  rogner: 'Trim',
} satisfies Catalog['enregistreur']
