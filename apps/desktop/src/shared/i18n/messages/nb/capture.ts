import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} skjermbilde', other: '{count} skjermbilder' },
  nbAnnotations: { one: '{count} merknad', other: '{count} merknader' },
  captureSupprimee: 'Skjermbildet ble flyttet til papirkurven',
  aucuneCapture: 'Ingen skjermbilder',
  aucuneCaptureTexte:
    'Ta bilde av en del av skjermen, legg til merknader og del bildet med ett klikk.',
  prendreCapture: 'Ta skjermbilde',
  ouRaccourci: 'eller {keys}',
  supprimerCapture: 'Slett «{title}»',
  supprimerCaptureTitre: 'Vil du slette dette skjermbildet?',
  supprimerCaptureTexte: 'Bildet flyttes til papirkurven på datamaskinen, sammen med merknadene.',
  annuler: 'Avbryt',
  supprimer: 'Slett',

  // screens/capture/Zone.tsx
  choisirZone: 'Velg området du vil ta bilde av',
  glisserZone: 'Dra for å velge et område',
  toutEcran: 'Hele skjermen',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Tilbake til skjermbilder',
  imageCopiee: 'Bildet er kopiert til utklippstavlen',
  imageTelechargee: 'Bildet er lastet ned',
  telechargementEchoue: 'Nedlastingen mislyktes.',
  echapRevenir: 'Trykk Esc for å gå tilbake til redigeringen',
  quitter: 'Avslutt',
  retourBibliotheque: 'Tilbake til biblioteket',
  enregistrementEnCours: 'Lagrer …',
  enregistree: 'Lagret',
  afficherDossier: 'Vis i mappe',
  telechargerPng: 'Last ned .png',
  copierImage: 'Kopier bilde',
  outilsAnnotation: 'Merknadsverktøy',
  couleur: 'Farge: {name}',
  annotations: 'Merknader',
  aucuneAnnotation:
    'Velg et verktøy til venstre, og tegn på bildet. Sløring skjuler sensitiv informasjon.',
  supprimerAnnotation: 'Slett merknaden «{title}»',
  transformerVideo: 'Gjør om til video',
  transformerVideoTexte:
    'Forklar dette skjermbildet høyt: Sargo Clip viser bildet i fullskjerm og åpner opptakeren.',
  commenterVideo: 'Kommenter på video',
  nouvelleCapture: 'Nytt skjermbilde',
  texteAnnotation: 'Merknadstekst',
  votreTexte: 'Teksten din',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Kunne ikke lese bildet',
  canevasIndisponible: 'Lerretet er utilgjengelig',
  exportImpossible: 'Kunne ikke eksportere bildet',
  bandeauInvitation: 'Last ned din egen gratis: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Opptaket kunne ikke starte.',
  enregistrementInterrompu: 'Opptaket ble avbrutt.',
} satisfies Catalog['capture']
