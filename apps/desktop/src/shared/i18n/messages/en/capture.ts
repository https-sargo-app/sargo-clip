import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} screenshot', other: '{count} screenshots' },
  nbAnnotations: { one: '{count} annotation', other: '{count} annotations' },
  captureSupprimee: 'Screenshot moved to the trash',
  aucuneCapture: 'No screenshots',
  aucuneCaptureTexte: 'Capture part of your screen, annotate it, and share the image in one click.',
  prendreCapture: 'Take a screenshot',
  ouRaccourci: 'or {keys}',
  supprimerCapture: 'Delete “{title}”',
  supprimerCaptureTitre: 'Delete this screenshot?',
  supprimerCaptureTexte: 'The image and its annotations are moved to your computer’s trash.',
  annuler: 'Cancel',
  supprimer: 'Delete',

  // screens/capture/Zone.tsx
  choisirZone: 'Choose the area to capture',
  glisserZone: 'Drag to select an area',
  toutEcran: 'Full screen',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Back to screenshots',
  imageCopiee: 'Image copied to clipboard',
  imageTelechargee: 'Image downloaded',
  telechargementEchoue: 'The download failed.',
  echapRevenir: 'Press Esc to return to the editor',
  quitter: 'Exit',
  retourBibliotheque: 'Back to library',
  enregistrementEnCours: 'Saving…',
  enregistree: 'Saved',
  afficherDossier: 'Show in folder',
  telechargerPng: 'Download .png',
  copierImage: 'Copy image',
  outilsAnnotation: 'Annotation tools',
  outilSelection: 'Select',
  outilFleche: 'Arrow',
  outilCadre: 'Box',
  outilTexte: 'Text',
  outilNumero: 'Number',
  outilFlou: 'Blur',
  outilSurligner: 'Highlight',
  couleurRouge: 'Red',
  couleurBleu: 'Blue',
  couleurJaune: 'Yellow',
  couleurNoir: 'Black',
  annotations: 'Annotations',
  aucuneAnnotation:
    'Pick a tool on the left, then draw on the image. Blur hides sensitive information.',
  supprimerAnnotation: 'Delete annotation “{title}”',
  transformerVideo: 'Turn into a video',
  transformerVideoTexte:
    'Walk through this screenshot out loud: Sargo Clip shows the image full screen and opens the recorder.',
  commenterVideo: 'Narrate on video',
  nouvelleCapture: 'New screenshot',
  texteAnnotation: 'Annotation text',
  votreTexte: 'Your text',

  // screens/capture/CaptureEditor.tsx — annotation list
  annotFleche: 'Arrow',
  annotFlecheDetail: 'Arrow',
  annotCadre: 'Box',
  annotCadreDetail: 'Rectangle',
  annotSurlignage: 'Highlight',
  annotSurlignageDetail: 'Highlighter',
  annotZoneMasquee: 'Hidden area',
  annotZoneMasqueeDetail: 'Blur · unreadable in the exported image',
  annotTexteVide: 'Empty text',
  annotTexteDetail: 'Text',
  annotNumero: 'Number {n}',
  annotNumeroDetail: 'Number',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Couldn’t read the image',
  canevasIndisponible: 'Canvas unavailable',
  exportImpossible: 'Couldn’t export the image',
  bandeauCredit: 'Made by Sargo Digital',
  bandeauInvitation: 'Get yours for free: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'The recording couldn’t start.',
  enregistrementInterrompu: 'The recording was interrupted.',
} satisfies Catalog['capture']
