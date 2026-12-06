import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} skärmbild', other: '{count} skärmbilder' },
  nbAnnotations: { one: '{count} annotering', other: '{count} annoteringar' },
  captureSupprimee: 'Skärmbilden har flyttats till papperskorgen',
  aucuneCapture: 'Inga skärmbilder',
  aucuneCaptureTexte:
    'Fånga en del av skärmen, annotera den och dela bilden med ett klick.',
  prendreCapture: 'Ta en skärmbild',
  ouRaccourci: 'eller {keys}',
  supprimerCapture: 'Radera ”{title}”',
  supprimerCaptureTitre: 'Radera den här skärmbilden?',
  supprimerCaptureTexte:
    'Bilden flyttas till datorns papperskorg tillsammans med sina annoteringar.',
  annuler: 'Avbryt',
  supprimer: 'Radera',

  // screens/capture/Zone.tsx
  choisirZone: 'Välj området att fånga',
  glisserZone: 'Dra för att välja ett område',
  toutEcran: 'Hela skärmen',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Tillbaka till skärmbilder',
  imageCopiee: 'Bilden har kopierats till urklipp',
  imageTelechargee: 'Bilden har hämtats',
  telechargementEchoue: 'Hämtningen misslyckades.',
  echapRevenir: 'Esc för att gå tillbaka till redigeraren',
  quitter: 'Stäng',
  retourBibliotheque: 'Tillbaka till biblioteket',
  enregistrementEnCours: 'Sparar…',
  enregistree: 'Sparad',
  afficherDossier: 'Visa i mapp',
  telechargerPng: 'Hämta .png',
  copierImage: 'Kopiera bild',
  outilsAnnotation: 'Annoteringsverktyg',
  couleur: 'Färg {name}',
  annotations: 'Annoteringar',
  aucuneAnnotation:
    'Välj ett verktyg till vänster och rita sedan på bilden. Oskärpa döljer känslig information.',
  supprimerAnnotation: 'Radera annoteringen ”{title}”',
  transformerVideo: 'Gör om till video',
  transformerVideoTexte:
    'Förklara skärmbilden högt: Sargo Clip visar bilden i helskärm och öppnar inspelaren.',
  commenterVideo: 'Kommentera på video',
  nouvelleCapture: 'Ny skärmbild',
  texteAnnotation: 'Annoteringstext',
  votreTexte: 'Din text',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Kunde inte läsa bilden',
  canevasIndisponible: 'Ritytan är inte tillgänglig',
  exportImpossible: 'Kunde inte exportera',
  bandeauInvitation: 'Hämta din egen gratis: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Inspelningen kunde inte starta.',
  enregistrementInterrompu: 'Inspelningen avbröts.',
} satisfies Catalog['capture']
