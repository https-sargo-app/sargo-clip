import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} skærmbillede', other: '{count} skærmbilleder' },
  nbAnnotations: { one: '{count} annotation', other: '{count} annotationer' },
  captureSupprimee: 'Skærmbilledet er flyttet til papirkurven',
  aucuneCapture: 'Ingen skærmbilleder',
  aucuneCaptureTexte:
    'Tag et billede af en del af skærmen, annotér det, og del billedet med et klik.',
  prendreCapture: 'Tag et skærmbillede',
  ouRaccourci: 'eller {keys}',
  supprimerCapture: 'Slet »{title}«',
  supprimerCaptureTitre: 'Slet dette skærmbillede?',
  supprimerCaptureTexte: 'Billedet flyttes til computerens papirkurv sammen med dets annotationer.',
  annuler: 'Annuller',
  supprimer: 'Slet',

  // screens/capture/Zone.tsx
  choisirZone: 'Vælg område til skærmbillede',
  glisserZone: 'Træk for at vælge et område',
  toutEcran: 'Hele skærmen',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Tilbage til skærmbilleder',
  imageCopiee: 'Billedet er kopieret til udklipsholderen',
  imageTelechargee: 'Billedet er hentet',
  telechargementEchoue: 'Download mislykkedes.',
  echapRevenir: 'Esc for at vende tilbage til editoren',
  quitter: 'Luk',
  retourBibliotheque: 'Tilbage til biblioteket',
  enregistrementEnCours: 'Gemmer…',
  enregistree: 'Gemt',
  afficherDossier: 'Vis i mappe',
  telechargerPng: 'Hent .png',
  copierImage: 'Kopiér billede',
  outilsAnnotation: 'Annotationsværktøjer',
  couleur: 'Farve {name}',
  annotations: 'Annotationer',
  aucuneAnnotation:
    'Vælg et værktøj til venstre, og tegn derefter på billedet. Sløring skjuler følsomme oplysninger.',
  supprimerAnnotation: 'Slet annotationen »{title}«',
  transformerVideo: 'Lav om til video',
  transformerVideoTexte:
    'Forklar skærmbilledet højt: Sargo Clip viser billedet på fuld skærm og åbner optageren.',
  commenterVideo: 'Kommentér på video',
  nouvelleCapture: 'Nyt skærmbillede',
  texteAnnotation: 'Annotationstekst',
  votreTexte: 'Din tekst',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Billedet kunne ikke læses',
  canevasIndisponible: 'Lærredet er ikke tilgængeligt',
  exportImpossible: 'Kunne ikke eksportere',
  bandeauInvitation: 'Hent din egen gratis: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Optagelsen kunne ikke starte.',
  enregistrementInterrompu: 'Optagelsen blev afbrudt.',
} satisfies Catalog['capture']
