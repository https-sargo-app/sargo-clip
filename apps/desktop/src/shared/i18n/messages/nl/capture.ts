import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} schermafbeelding', other: '{count} schermafbeeldingen' },
  nbAnnotations: { one: '{count} annotatie', other: '{count} annotaties' },
  captureSupprimee: 'Schermafbeelding naar de prullenmand verplaatst',
  aucuneCapture: 'Geen schermafbeeldingen',
  aucuneCaptureTexte:
    'Leg een deel van je scherm vast, voorzie het van annotaties en deel de afbeelding met één klik.',
  prendreCapture: 'Schermafbeelding maken',
  ouRaccourci: 'of {keys}',
  supprimerCapture: '“{title}” verwijderen',
  supprimerCaptureTitre: 'Deze schermafbeelding verwijderen?',
  supprimerCaptureTexte:
    'De afbeelding wordt met de annotaties naar de prullenmand van je computer verplaatst.',
  annuler: 'Annuleren',
  supprimer: 'Verwijderen',

  // screens/capture/Zone.tsx
  choisirZone: 'Kies het gebied om vast te leggen',
  glisserZone: 'Sleep om een gebied te kiezen',
  toutEcran: 'Volledig scherm',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Terug naar schermafbeeldingen',
  imageCopiee: 'Afbeelding naar klembord gekopieerd',
  imageTelechargee: 'Afbeelding gedownload',
  telechargementEchoue: 'Downloaden is mislukt.',
  echapRevenir: 'Esc om terug te gaan naar de editor',
  quitter: 'Sluiten',
  retourBibliotheque: 'Terug naar bibliotheek',
  enregistrementEnCours: 'Opslaan…',
  enregistree: 'Opgeslagen',
  afficherDossier: 'Tonen in map',
  telechargerPng: '.png downloaden',
  copierImage: 'Afbeelding kopiëren',
  outilsAnnotation: 'Annotatietools',
  couleur: 'Kleur {name}',
  annotations: 'Annotaties',
  aucuneAnnotation:
    'Kies links een tool en teken dan op de afbeelding. Vervaging verbergt gevoelige informatie.',
  supprimerAnnotation: 'Annotatie “{title}” verwijderen',
  transformerVideo: 'Omzetten in video',
  transformerVideoTexte:
    'Licht deze schermafbeelding hardop toe: Sargo Clip toont de afbeelding schermvullend en opent de recorder.',
  commenterVideo: 'Toelichten op video',
  nouvelleCapture: 'Nieuwe schermafbeelding',
  texteAnnotation: 'Tekst van annotatie',
  votreTexte: 'Je tekst',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Kan niet lezen',
  canevasIndisponible: 'Canvas niet beschikbaar',
  exportImpossible: 'Kan niet exporteren',
  bandeauInvitation: 'Download de jouwe gratis: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'De opname kon niet starten.',
  enregistrementInterrompu: 'De opname is onderbroken.',
} satisfies Catalog['capture']
