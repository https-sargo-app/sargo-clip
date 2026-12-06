import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    one: '{count} posnetek',
    two: '{count} posnetka',
    few: '{count} posnetki',
    other: '{count} posnetkov',
  },
  nbAnnotations: {
    one: '{count} pripis',
    two: '{count} pripisa',
    few: '{count} pripisi',
    other: '{count} pripisov',
  },
  captureSupprimee: 'Posnetek zaslona premaknjen v koš',
  aucuneCapture: 'Ni posnetkov zaslona',
  aucuneCaptureTexte: 'Zajemite del zaslona, dodajte pripise in delite sliko z enim klikom.',
  prendreCapture: 'Zajemi zaslon',
  ouRaccourci: 'ali {keys}',
  supprimerCapture: 'Izbriši „{title}“',
  supprimerCaptureTitre: 'Želite izbrisati ta posnetek zaslona?',
  supprimerCaptureTexte: 'Slika se skupaj s pripisi premakne v koš v računalniku.',
  annuler: 'Prekliči',
  supprimer: 'Izbriši',

  // screens/capture/Zone.tsx
  choisirZone: 'Izberite območje za zajem',
  glisserZone: 'Povlecite, da izberete območje',
  toutEcran: 'Cel zaslon',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Nazaj na posnetke zaslona',
  imageCopiee: 'Slika kopirana v odložišče',
  imageTelechargee: 'Slika prenesena',
  telechargementEchoue: 'Prenos ni uspel.',
  echapRevenir: 'Esc za vrnitev v urejevalnik',
  quitter: 'Izhod',
  retourBibliotheque: 'Nazaj v knjižnico',
  enregistrementEnCours: 'Shranjevanje…',
  enregistree: 'Shranjeno',
  afficherDossier: 'Pokaži v mapi',
  telechargerPng: 'Prenesi .png',
  copierImage: 'Kopiraj sliko',
  outilsAnnotation: 'Orodja za pripise',
  couleur: 'Barva: {name}',
  annotations: 'Pripisi',
  aucuneAnnotation:
    'Na levi izberite orodje in rišite po sliki. Zameglitev skrije občutljive podatke.',
  supprimerAnnotation: 'Izbriši pripis „{title}“',
  transformerVideo: 'Pretvori v video',
  transformerVideoTexte:
    'Ta posnetek zaslona razložite na glas: Sargo Clip prikaže sliko čez cel zaslon in odpre snemanje.',
  commenterVideo: 'Komentiraj v videu',
  nouvelleCapture: 'Nov posnetek zaslona',
  texteAnnotation: 'Besedilo pripisa',
  votreTexte: 'Vaše besedilo',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Slike ni mogoče prebrati',
  canevasIndisponible: 'Platno ni na voljo',
  exportImpossible: 'Slike ni mogoče izvoziti',
  bandeauInvitation: 'Prenesite si ga brezplačno: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Snemanja ni bilo mogoče začeti.',
  enregistrementInterrompu: 'Snemanje je bilo prekinjeno.',
} satisfies Catalog['capture']
