import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} captură', few: '{count} capturi', other: '{count} de capturi' },
  nbAnnotations: { one: '{count} adnotare', few: '{count} adnotări', other: '{count} de adnotări' },
  captureSupprimee: 'Captură mutată în coș',
  aucuneCapture: 'Nicio captură de ecran',
  aucuneCaptureTexte:
    'Capturați o zonă a ecranului, adnotați-o și partajați imaginea cu un singur clic.',
  prendreCapture: 'Fă o captură',
  ouRaccourci: 'sau {keys}',
  supprimerCapture: 'Șterge „{title}”',
  supprimerCaptureTitre: 'Ștergeți această captură?',
  supprimerCaptureTexte: 'Imaginea este mutată în coșul computerului, împreună cu adnotările.',
  annuler: 'Anulează',
  supprimer: 'Șterge',

  // screens/capture/Zone.tsx
  choisirZone: 'Alegeți zona de capturat',
  glisserZone: 'Trageți pentru a alege o zonă',
  toutEcran: 'Tot ecranul',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Înapoi la capturi',
  imageCopiee: 'Imagine copiată în clipboard',
  imageTelechargee: 'Imagine descărcată',
  telechargementEchoue: 'Descărcarea a eșuat.',
  echapRevenir: 'Esc pentru a reveni la editor',
  quitter: 'Ieși',
  retourBibliotheque: 'Înapoi la bibliotecă',
  enregistrementEnCours: 'Se salvează…',
  enregistree: 'Salvat',
  afficherDossier: 'Afișează în dosar',
  telechargerPng: 'Descarcă .png',
  copierImage: 'Copiază imaginea',
  outilsAnnotation: 'Instrumente de adnotare',
  couleur: 'Culoare: {name}',
  annotations: 'Adnotări',
  aucuneAnnotation:
    'Alegeți un instrument din stânga, apoi desenați pe imagine. Estomparea ascunde informațiile sensibile.',
  supprimerAnnotation: 'Șterge adnotarea „{title}”',
  transformerVideo: 'Transformă în videoclip',
  transformerVideoTexte:
    'Explicați această captură cu voce tare: Sargo Clip afișează imaginea pe tot ecranul și deschide înregistratorul.',
  commenterVideo: 'Comentează în videoclip',
  nouvelleCapture: 'Captură nouă',
  texteAnnotation: 'Textul adnotării',
  votreTexte: 'Textul dvs.',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Imaginea nu poate fi citită',
  canevasIndisponible: 'Suprafața de desen nu este disponibilă',
  exportImpossible: 'Exportul a eșuat',
  bandeauInvitation: 'Obțineți-l gratuit: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Înregistrarea nu a putut porni.',
  enregistrementInterrompu: 'Înregistrarea a fost întreruptă.',
} satisfies Catalog['capture']
