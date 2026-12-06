import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    one: '{count} snímka',
    few: '{count} snímky',
    many: '{count} snímky',
    other: '{count} snímok',
  },
  nbAnnotations: {
    one: '{count} anotácia',
    few: '{count} anotácie',
    many: '{count} anotácie',
    other: '{count} anotácií',
  },
  captureSupprimee: 'Snímka presunutá do koša',
  aucuneCapture: 'Žiadne snímky obrazovky',
  aucuneCaptureTexte:
    'Zachyťte časť obrazovky, pridajte anotácie a zdieľajte obrázok jedným kliknutím.',
  prendreCapture: 'Urobiť snímku',
  ouRaccourci: 'alebo {keys}',
  supprimerCapture: 'Odstrániť „{title}“',
  supprimerCaptureTitre: 'Odstrániť túto snímku?',
  supprimerCaptureTexte: 'Obrázok sa spolu s anotáciami presunie do koša v počítači.',
  annuler: 'Zrušiť',
  supprimer: 'Odstrániť',

  // screens/capture/Zone.tsx
  choisirZone: 'Vyberte oblasť na zachytenie',
  glisserZone: 'Ťahaním vyberte oblasť',
  toutEcran: 'Celá obrazovka',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Späť na snímky',
  imageCopiee: 'Obrázok skopírovaný do schránky',
  imageTelechargee: 'Obrázok stiahnutý',
  telechargementEchoue: 'Sťahovanie zlyhalo.',
  echapRevenir: 'Esc – návrat do editora',
  quitter: 'Ukončiť',
  retourBibliotheque: 'Späť do knižnice',
  enregistrementEnCours: 'Ukladá sa…',
  enregistree: 'Uložené',
  afficherDossier: 'Zobraziť v priečinku',
  telechargerPng: 'Stiahnuť .png',
  copierImage: 'Kopírovať obrázok',
  outilsAnnotation: 'Nástroje anotácií',
  couleur: 'Farba: {name}',
  annotations: 'Anotácie',
  aucuneAnnotation: 'Vľavo vyberte nástroj a kreslite do obrázka. Rozmazanie skryje citlivé údaje.',
  supprimerAnnotation: 'Odstrániť anotáciu „{title}“',
  transformerVideo: 'Premeniť na video',
  transformerVideoTexte:
    'Okomentujte túto snímku nahlas: Sargo Clip zobrazí obrázok na celú obrazovku a otvorí nahrávanie.',
  commenterVideo: 'Okomentovať vo videu',
  nouvelleCapture: 'Nová snímka',
  texteAnnotation: 'Text anotácie',
  votreTexte: 'Váš text',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Obrázok sa nedá načítať',
  canevasIndisponible: 'Plátno nie je k dispozícii',
  exportImpossible: 'Obrázok sa nedá exportovať',
  bandeauInvitation: 'Stiahnite si ho zadarmo: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Nahrávanie sa nepodarilo spustiť.',
  enregistrementInterrompu: 'Nahrávanie sa prerušilo.',
} satisfies Catalog['capture']
