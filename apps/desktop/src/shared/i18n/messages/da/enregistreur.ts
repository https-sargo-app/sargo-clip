import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Annuller',
  termine: 'Færdig',
  fermer: 'Luk',
  camera: 'Kamera',
  apercuCamera: 'Kameraeksempel',
  niveauMicro: 'Mikrofonniveau',
  notesOrateur: 'Talernoter',
  couleurLibre: 'Egen farve',
  aucuneCamera: 'Intet kamera fundet',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Områder, der skal sløres',
  flouChoisirZones: 'Vælg områder, der skal sløres',
  zoneFloutee: 'Sløret område',
  retirerZoneFloutee: 'Fjern sløret område {number}',
  flouMaximum: { one: 'Højst {count} område', other: 'Højst {count} områder' },
  flouConsigne: 'Træk for at vælge de områder, der skal sløres',
  toutEffacer: 'Ryd alt',

  // Bubble.tsx
  bulleTitre: 'Kameraboble',
  afficherCamera: 'Vis kamera',
  tailleEtFormeBulle: 'Boblens størrelse og form',
  tailleBulle: 'Boblens størrelse',
  reglagesCamera: 'Kameraindstillinger',
  fermerPanneauCamera: 'Luk kameraindstillingerne',
  forme: 'Form',
  filtre: 'Filter',
  arrierePlan: 'Baggrund',
  aucunArrierePlan: 'Ingen baggrund',
  flouLeger: 'Let sløring',
  flouFort: 'Kraftig sløring',
  fondGrisClair: 'Lysegrå baggrund',
  fondGris: 'Grå baggrund',
  fondNoir: 'Sort baggrund',
  imageArrierePlan: 'Baggrundsbillede…',
  preparationDetourage: 'Gør fritlægning klar…',
  arrierePlansIndisponibles:
    'Baggrunde er ikke tilgængelige på denne computer (kræver grafikacceleration).',
  effetMiroir: 'Spejlvend',

  // CameraStage.tsx
  cameraSeule: 'Kun kamera',
  imageCamera: 'Kamerabillede',
  quitterPleinEcran: 'Afslut fuld skærm',
  pleinEcran: 'Fuld skærm',

  // Controls.tsx
  controlesEnregistrement: 'Optagelsesknapper',
  arreterEtTerminer: 'Stop og afslut',
  reprendre: 'Genoptag',
  pause: 'Pause',
  revenirEtRogner: 'Spol tilbage og trim',
  dureeEnregistree: 'Optaget tid',
  microMuetDetail: 'Ingen lyd registreret: Tjek, at mikrofonen ikke er slået fra eller frakoblet.',
  microMuet: 'Mikrofon slået fra?',
  ajouterRepere: 'Tilføj markør',
  ajouterRepereRaccourci: 'Tilføj markør ({keys})',
  repereAjoute: 'Markør {number} tilføjet',
  dessinerEcran: 'Tegn på skærmen',
  recommencer: 'Start forfra',
  annulerEtSupprimer: 'Annuller og slet',

  // Draw.tsx
  dessinEcran: 'Tegning på skærmen',
  outilsDessin: 'Tegneværktøjer',

  // Notes.tsx
  notes: 'Noter',
  terminer: 'Færdig',
  modifier: 'Redigér',
  fermerNotes: 'Luk noter',
  texteNotes: 'Notetekst',
  notesExemple:
    '# Introduktion\nSkriv dine noter her. En linje, der starter med #, bliver en overskrift.',
  aucuneNote: 'Ingen noter. Vælg »Redigér« for at skrive dem.',
  pauseDefilement: 'Sæt rulning på pause',
  lancerDefilement: 'Start rulning',
  vitesse: 'Hastighed',
  vitesseDefilement: 'Rullehastighed',

  // Ready.tsx
  videoPrete: 'Din video er klar',
  enregistreeLocalement: 'Gemt på denne computer i MP4-format.',
  afficherDansDossier: 'Vis i mappe',
  ouvrirVideo: 'Åbn video',
  partager: 'Del',
  refaireEnregistrement: 'Optag igen',
  finalisation: 'Færdiggør videoen…',
  conversionLocale: 'Konverterer til MP4 på denne computer.',
  conversionVideo: 'Konvertering af video',

  // RecordZone.tsx
  choisirZone: 'Vælg det område, der skal optages',
  zoneConsigne: 'Træk for at vælge det område, der skal optages',

  // Studio.tsx
  fondStudio: 'Studiebaggrund',
  choisirFenetre: 'Vælg det vindue, der skal optages',
  choisirFenetreNommee: 'Vælg »{name}«',
  enregistrerFenetreNommee: 'Optag vinduet »{name}«',
  fenetresOuvertes: 'Åbne vinduer',
  rechercheFenetres: 'Søger efter vinduer…',
  fenetreConsigne: 'Peg på et vindue, og klik for at optage det',
  fenetreChoisie: 'Valgt vindue',

  // Trim.tsx
  secondesRognees: '{seconds} s trimmet',
  retablir: 'Gendan',
  reprendreEnregistrement: 'Genoptag optagelsen',
  rognerFin: 'Trim slutningen af optagelsen',
  dureeARogner: 'Tid, der skal trimmes',
  quitter: 'Luk',
  rognerResume: 'trimmes · kan gendannes, indtil optagelsen slutter',
  rogner: 'Trim',
} satisfies Catalog['enregistreur']
