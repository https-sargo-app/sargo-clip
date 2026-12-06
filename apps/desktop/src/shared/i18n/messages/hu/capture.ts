import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} képernyőkép', other: '{count} képernyőkép' },
  nbAnnotations: { one: '{count} annotáció', other: '{count} annotáció' },
  captureSupprimee: 'Képernyőkép áthelyezve a kukába',
  aucuneCapture: 'Nincs képernyőkép',
  aucuneCaptureTexte:
    'Rögzítse a képernyő egy területét, lássa el annotációkkal, és ossza meg a képet egy kattintással.',
  prendreCapture: 'Képernyőkép készítése',
  ouRaccourci: 'vagy {keys}',
  supprimerCapture: '„{title}” törlése',
  supprimerCaptureTitre: 'Törli ezt a képernyőképet?',
  supprimerCaptureTexte: 'A kép az annotációival együtt a számítógép kukájába kerül.',
  annuler: 'Mégse',
  supprimer: 'Törlés',

  // screens/capture/Zone.tsx
  choisirZone: 'A rögzítendő terület kiválasztása',
  glisserZone: 'Húzással jelöljön ki egy területet',
  toutEcran: 'Teljes képernyő',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Vissza a képernyőképekhez',
  imageCopiee: 'Kép a vágólapra másolva',
  imageTelechargee: 'Kép letöltve',
  telechargementEchoue: 'A letöltés sikertelen.',
  echapRevenir: 'Esc: vissza a szerkesztőbe',
  quitter: 'Kilépés',
  retourBibliotheque: 'Vissza a könyvtárba',
  enregistrementEnCours: 'Mentés…',
  enregistree: 'Mentve',
  afficherDossier: 'Megjelenítés a mappában',
  telechargerPng: 'PNG letöltése',
  copierImage: 'Kép másolása',
  outilsAnnotation: 'Annotációs eszközök',
  couleur: 'Szín: {name}',
  annotations: 'Annotációk',
  aucuneAnnotation:
    'Válasszon egy eszközt a bal oldalon, majd rajzoljon a képre. Az elmosás elrejti a bizalmas adatokat.',
  supprimerAnnotation: '„{title}” annotáció törlése',
  transformerVideo: 'Átalakítás videóvá',
  transformerVideoTexte:
    'Magyarázza el hangosan ezt a képernyőképet: a Sargo Clip teljes képernyőn megjeleníti a képet, és megnyitja a felvevőt.',
  commenterVideo: 'Magyarázat videóban',
  nouvelleCapture: 'Új képernyőkép',
  texteAnnotation: 'Annotáció szövege',
  votreTexte: 'Az Ön szövege',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'A kép nem olvasható',
  canevasIndisponible: 'A vászon nem érhető el',
  exportImpossible: 'Az exportálás sikertelen',
  bandeauInvitation: 'Töltse le ingyen: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'A felvétel nem indult el.',
  enregistrementInterrompu: 'A felvétel megszakadt.',
} satisfies Catalog['capture']
