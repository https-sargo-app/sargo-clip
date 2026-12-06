import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} kuvakaappaus', other: '{count} kuvakaappausta' },
  nbAnnotations: { one: '{count} merkintä', other: '{count} merkintää' },
  captureSupprimee: 'Kuvakaappaus siirretty roskakoriin',
  aucuneCapture: 'Ei kuvakaappauksia',
  aucuneCaptureTexte: 'Kaappaa alue näytöltä, lisää merkinnät ja jaa kuva yhdellä napsautuksella.',
  prendreCapture: 'Ota kuvakaappaus',
  ouRaccourci: 'tai {keys}',
  supprimerCapture: 'Poista ”{title}”',
  supprimerCaptureTitre: 'Poistetaanko tämä kuvakaappaus?',
  supprimerCaptureTexte: 'Kuva siirretään merkintöineen tietokoneen roskakoriin.',
  annuler: 'Peruuta',
  supprimer: 'Poista',

  // screens/capture/Zone.tsx
  choisirZone: 'Valitse kaapattava alue',
  glisserZone: 'Valitse alue vetämällä',
  toutEcran: 'Koko näyttö',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Takaisin kuvakaappauksiin',
  imageCopiee: 'Kuva kopioitu leikepöydälle',
  imageTelechargee: 'Kuva ladattu',
  telechargementEchoue: 'Lataus epäonnistui.',
  echapRevenir: 'Palaa editoriin painamalla Esc',
  quitter: 'Lopeta',
  retourBibliotheque: 'Takaisin kirjastoon',
  enregistrementEnCours: 'Tallennetaan…',
  enregistree: 'Tallennettu',
  afficherDossier: 'Näytä kansiossa',
  telechargerPng: 'Lataa .png',
  copierImage: 'Kopioi kuva',
  outilsAnnotation: 'Merkintätyökalut',
  couleur: 'Väri: {name}',
  annotations: 'Merkinnät',
  aucuneAnnotation:
    'Valitse työkalu vasemmalta ja piirrä kuvaan. Sumennus piilottaa arkaluonteiset tiedot.',
  supprimerAnnotation: 'Poista merkintä ”{title}”',
  transformerVideo: 'Muuta videoksi',
  transformerVideoTexte:
    'Selitä tämä kuvakaappaus ääneen: Sargo Clip näyttää kuvan koko näytöllä ja avaa nauhoittimen.',
  commenterVideo: 'Kommentoi videolla',
  nouvelleCapture: 'Uusi kuvakaappaus',
  texteAnnotation: 'Merkinnän teksti',
  votreTexte: 'Tekstisi',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Kuvaa ei voitu lukea',
  canevasIndisponible: 'Piirtoalusta ei ole käytettävissä',
  exportImpossible: 'Kuvaa ei voitu viedä',
  bandeauInvitation: 'Lataa omasi ilmaiseksi: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Nauhoitusta ei voitu aloittaa.',
  enregistrementInterrompu: 'Nauhoitus keskeytyi.',
} satisfies Catalog['capture']
