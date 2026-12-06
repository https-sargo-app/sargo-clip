import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Cancel',
  termine: 'Done',
  fermer: 'Close',
  camera: 'Camera',
  apercuCamera: 'Camera preview',
  niveauMicro: 'Microphone level',
  notesOrateur: 'Speaker notes',
  couleurLibre: 'Custom color',
  aucuneCamera: 'No camera found',
  pourcentage: '{value}%',
  secondes: '{seconds}s',

  // Blur.tsx
  flouTitre: 'Areas to blur',
  flouChoisirZones: 'Choose areas to blur',
  zoneFloutee: 'Blurred area',
  retirerZoneFloutee: 'Remove blurred area {number}',
  flouMaximum: { one: 'Up to {count} area', other: 'Up to {count} areas' },
  flouConsigne: 'Drag to select the areas to blur',
  toutEffacer: 'Clear all',

  // Bubble.tsx
  bulleTitre: 'Camera bubble',
  afficherCamera: 'Show camera',
  tailleEtFormeBulle: 'Bubble size and shape',
  tailleBulle: 'Bubble size',
  reglagesCamera: 'Camera settings',
  fermerPanneauCamera: 'Close camera settings',
  forme: 'Shape',
  filtre: 'Filter',
  arrierePlan: 'Background',
  aucunArrierePlan: 'No background',
  flouLeger: 'Light blur',
  flouFort: 'Strong blur',
  fondGrisClair: 'Light gray background',
  fondGris: 'Gray background',
  fondNoir: 'Black background',
  imageArrierePlan: 'Background image…',
  preparationDetourage: 'Preparing background removal…',
  arrierePlansIndisponibles:
    'Backgrounds aren’t available on this computer (graphics acceleration required).',
  effetMiroir: 'Mirror camera',

  // CameraStage.tsx
  cameraSeule: 'Camera only',
  imageCamera: 'Camera feed',
  quitterPleinEcran: 'Exit full screen',
  pleinEcran: 'Full screen',

  // Controls.tsx
  controlesEnregistrement: 'Recording controls',
  arreterEtTerminer: 'Stop and finish',
  reprendre: 'Resume',
  pause: 'Pause',
  revenirEtRogner: 'Rewind and trim',
  dureeEnregistree: 'Recorded time',
  microMuetDetail: 'No sound detected: check that your microphone isn’t muted or unplugged.',
  microMuet: 'Mic muted?',
  ajouterRepere: 'Add marker',
  ajouterRepereRaccourci: 'Add marker ({keys})',
  repereAjoute: 'Marker {number} added',
  dessinerEcran: 'Draw on screen',
  recommencer: 'Start over',
  annulerEtSupprimer: 'Cancel and delete',

  // Draw.tsx
  dessinEcran: 'On-screen drawing',
  outilsDessin: 'Drawing tools',

  // Notes.tsx
  notes: 'Notes',
  terminer: 'Done',
  modifier: 'Edit',
  fermerNotes: 'Close notes',
  texteNotes: 'Notes text',
  notesExemple: '# Introduction\nWrite your notes here. A line starting with # becomes a heading.',
  aucuneNote: 'No notes yet. Choose “Edit” to write them.',
  pauseDefilement: 'Pause scrolling',
  lancerDefilement: 'Start scrolling',
  vitesse: 'Speed',
  vitesseDefilement: 'Scrolling speed',

  // Ready.tsx
  videoPrete: 'Your video is ready',
  enregistreeLocalement: 'Saved on this computer as an MP4.',
  afficherDansDossier: 'Show in folder',
  ouvrirVideo: 'Open video',
  partager: 'Share',
  refaireEnregistrement: 'Record again',
  finalisation: 'Finishing your video…',
  conversionLocale: 'Converting to MP4 on this computer.',
  conversionVideo: 'Video conversion',

  // RecordZone.tsx
  choisirZone: 'Choose the area to record',
  zoneConsigne: 'Drag to select the area to record',

  // Studio.tsx
  fondStudio: 'Studio background',
  choisirFenetre: 'Choose the window to record',
  choisirFenetreNommee: 'Choose “{name}”',
  enregistrerFenetreNommee: 'Record the “{name}” window',
  fenetresOuvertes: 'Open windows',
  rechercheFenetres: 'Looking for windows…',
  fenetreConsigne: 'Hover over a window, then click to record it',
  fenetreChoisie: 'Selected window',

  // Trim.tsx
  secondesRognees: '{seconds}s trimmed',
  retablir: 'Restore',
  reprendreEnregistrement: 'Resume recording',
  rognerFin: 'Trim the end of the recording',
  dureeARogner: 'Duration to trim',
  quitter: 'Close',
  rognerResume: 'will be trimmed · you can restore them until you stop recording',
  rogner: 'Trim',
} satisfies Catalog['enregistreur']
