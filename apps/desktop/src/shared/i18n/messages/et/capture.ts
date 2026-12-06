import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} kuvatõmmis', other: '{count} kuvatõmmist' },
  nbAnnotations: { one: '{count} märkus', other: '{count} märkust' },
  captureSupprimee: 'Kuvatõmmis teisaldati prügikasti',
  aucuneCapture: 'Kuvatõmmiseid pole',
  aucuneCaptureTexte: 'Jäädvusta osa ekraanist, lisa märkused ja jaga pilti ühe klõpsuga.',
  prendreCapture: 'Tee kuvatõmmis',
  ouRaccourci: 'või {keys}',
  supprimerCapture: 'Kustuta „{title}“',
  supprimerCaptureTitre: 'Kas kustutada see kuvatõmmis?',
  supprimerCaptureTexte: 'Pilt teisaldatakse koos märkustega arvuti prügikasti.',
  annuler: 'Tühista',
  supprimer: 'Kustuta',

  // screens/capture/Zone.tsx
  choisirZone: 'Vali jäädvustatav ala',
  glisserZone: 'Lohista ala valimiseks',
  toutEcran: 'Kogu ekraan',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Tagasi kuvatõmmiste juurde',
  imageCopiee: 'Pilt kopeeriti lõikelauale',
  imageTelechargee: 'Pilt laaditi alla',
  telechargementEchoue: 'Allalaadimine nurjus.',
  echapRevenir: 'Redaktorisse naasmiseks vajuta Esc',
  quitter: 'Välju',
  retourBibliotheque: 'Tagasi teeki',
  enregistrementEnCours: 'Salvestamine…',
  enregistree: 'Salvestatud',
  afficherDossier: 'Kuva kaustas',
  telechargerPng: 'Laadi alla .png',
  copierImage: 'Kopeeri pilt',
  outilsAnnotation: 'Märkuste tööriistad',
  couleur: 'Värv: {name}',
  annotations: 'Märkused',
  aucuneAnnotation: 'Vali vasakult tööriist ja joonista pildile. Hägustus peidab tundliku teabe.',
  supprimerAnnotation: 'Kustuta märkus „{title}“',
  transformerVideo: 'Muuda videoks',
  transformerVideoTexte:
    'Selgita seda kuvatõmmist valjusti: Sargo Clip kuvab pildi täisekraanil ja avab lindistaja.',
  commenterVideo: 'Kommenteeri videos',
  nouvelleCapture: 'Uus kuvatõmmis',
  texteAnnotation: 'Märkuse tekst',
  votreTexte: 'Sinu tekst',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Pilti ei saanud lugeda',
  canevasIndisponible: 'Lõuend pole saadaval',
  exportImpossible: 'Pilti ei saanud eksportida',
  bandeauInvitation: 'Laadi oma tasuta alla: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Lindistamist ei saanud alustada.',
  enregistrementInterrompu: 'Lindistamine katkestati.',
} satisfies Catalog['capture']
