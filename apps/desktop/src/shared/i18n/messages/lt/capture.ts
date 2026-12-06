import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: {
    one: '{count} ekrano kopija',
    few: '{count} ekrano kopijos',
    many: '{count} ekrano kopijos',
    other: '{count} ekrano kopijų',
  },
  nbAnnotations: {
    one: '{count} anotacija',
    few: '{count} anotacijos',
    many: '{count} anotacijos',
    other: '{count} anotacijų',
  },
  captureSupprimee: 'Ekrano kopija perkelta į šiukšlinę',
  aucuneCapture: 'Ekrano kopijų nėra',
  aucuneCaptureTexte:
    'Užfiksuokite ekrano sritį, pridėkite anotacijų ir bendrinkite vaizdą vienu spustelėjimu.',
  prendreCapture: 'Daryti ekrano kopiją',
  ouRaccourci: 'arba {keys}',
  supprimerCapture: 'Ištrinti „{title}“',
  supprimerCaptureTitre: 'Ištrinti šią ekrano kopiją?',
  supprimerCaptureTexte: 'Vaizdas kartu su anotacijomis perkeliamas į kompiuterio šiukšlinę.',
  annuler: 'Atšaukti',
  supprimer: 'Ištrinti',

  // screens/capture/Zone.tsx
  choisirZone: 'Pasirinkite fiksuojamą sritį',
  glisserZone: 'Vilkite, kad pasirinktumėte sritį',
  toutEcran: 'Visas ekranas',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Atgal į ekrano kopijas',
  imageCopiee: 'Vaizdas nukopijuotas į iškarpinę',
  imageTelechargee: 'Vaizdas atsisiųstas',
  telechargementEchoue: 'Atsisiųsti nepavyko.',
  echapRevenir: 'Paspauskite Esc, kad grįžtumėte į rengyklę',
  quitter: 'Išeiti',
  retourBibliotheque: 'Atgal į biblioteką',
  enregistrementEnCours: 'Išsaugoma…',
  enregistree: 'Išsaugota',
  afficherDossier: 'Rodyti aplanke',
  telechargerPng: 'Atsisiųsti .png',
  copierImage: 'Kopijuoti vaizdą',
  outilsAnnotation: 'Anotavimo įrankiai',
  couleur: 'Spalva: {name}',
  annotations: 'Anotacijos',
  aucuneAnnotation:
    'Kairėje pasirinkite įrankį, tada pieškite ant vaizdo. Suliejimas paslepia neskelbtiną informaciją.',
  supprimerAnnotation: 'Ištrinti anotaciją „{title}“',
  transformerVideo: 'Paversti vaizdo įrašu',
  transformerVideoTexte:
    'Paaiškinkite šią ekrano kopiją balsu: Sargo Clip parodo vaizdą per visą ekraną ir atidaro įrašymo įrankį.',
  commenterVideo: 'Komentuoti vaizdo įraše',
  nouvelleCapture: 'Nauja ekrano kopija',
  texteAnnotation: 'Anotacijos tekstas',
  votreTexte: 'Jūsų tekstas',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Nepavyko nuskaityti vaizdo',
  canevasIndisponible: 'Drobė nepasiekiama',
  exportImpossible: 'Nepavyko eksportuoti vaizdo',
  bandeauInvitation: 'Atsisiųskite savo nemokamai: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Įrašymo pradėti nepavyko.',
  enregistrementInterrompu: 'Įrašymas nutrauktas.',
} satisfies Catalog['capture']
