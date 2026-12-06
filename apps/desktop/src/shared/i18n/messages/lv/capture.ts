import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    zero: '{count} ekrānuzņēmumu',
    one: '{count} ekrānuzņēmums',
    other: '{count} ekrānuzņēmumi',
  },
  nbAnnotations: {
    zero: '{count} anotāciju',
    one: '{count} anotācija',
    other: '{count} anotācijas',
  },
  captureSupprimee: 'Ekrānuzņēmums pārvietots uz atkritni',
  aucuneCapture: 'Nav ekrānuzņēmumu',
  aucuneCaptureTexte:
    'Uzņemiet ekrāna apgabalu, pievienojiet anotācijas un kopīgojiet attēlu ar vienu klikšķi.',
  prendreCapture: 'Uzņemt ekrānuzņēmumu',
  ouRaccourci: 'vai {keys}',
  supprimerCapture: 'Dzēst „{title}”',
  supprimerCaptureTitre: 'Vai dzēst šo ekrānuzņēmumu?',
  supprimerCaptureTexte: 'Attēls kopā ar anotācijām tiek pārvietots uz datora atkritni.',
  annuler: 'Atcelt',
  supprimer: 'Dzēst',

  // screens/capture/Zone.tsx
  choisirZone: 'Izvēlieties uzņemamo apgabalu',
  glisserZone: 'Velciet, lai izvēlētos apgabalu',
  toutEcran: 'Viss ekrāns',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Atpakaļ uz ekrānuzņēmumiem',
  imageCopiee: 'Attēls nokopēts starpliktuvē',
  imageTelechargee: 'Attēls lejupielādēts',
  telechargementEchoue: 'Lejupielāde neizdevās.',
  echapRevenir: 'Nospiediet Esc, lai atgrieztos redaktorā',
  quitter: 'Iziet',
  retourBibliotheque: 'Atpakaļ uz bibliotēku',
  enregistrementEnCours: 'Saglabā…',
  enregistree: 'Saglabāts',
  afficherDossier: 'Rādīt mapē',
  telechargerPng: 'Lejupielādēt .png',
  copierImage: 'Kopēt attēlu',
  outilsAnnotation: 'Anotāciju rīki',
  couleur: 'Krāsa: {name}',
  annotations: 'Anotācijas',
  aucuneAnnotation:
    'Kreisajā pusē izvēlieties rīku un zīmējiet uz attēla. Izplūdums paslēpj sensitīvu informāciju.',
  supprimerAnnotation: 'Dzēst anotāciju „{title}”',
  transformerVideo: 'Pārvērst par video',
  transformerVideoTexte:
    'Paskaidrojiet šo ekrānuzņēmumu skaļi: Sargo Clip parāda attēlu pilnekrānā un atver ierakstītāju.',
  commenterVideo: 'Komentēt video',
  nouvelleCapture: 'Jauns ekrānuzņēmums',
  texteAnnotation: 'Anotācijas teksts',
  votreTexte: 'Jūsu teksts',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Neizdevās nolasīt attēlu',
  canevasIndisponible: 'Audekls nav pieejams',
  exportImpossible: 'Neizdevās eksportēt attēlu',
  bandeauInvitation: 'Lejupielādējiet savu bez maksas: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Ierakstu neizdevās sākt.',
  enregistrementInterrompu: 'Ieraksts tika pārtraukts.',
} satisfies Catalog['capture']
