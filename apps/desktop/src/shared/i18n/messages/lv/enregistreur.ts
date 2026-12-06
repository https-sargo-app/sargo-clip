import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Atcelt',
  termine: 'Gatavs',
  fermer: 'Aizvērt',
  camera: 'Kamera',
  apercuCamera: 'Kameras priekšskatījums',
  niveauMicro: 'Mikrofona līmenis',
  notesOrateur: 'Runātāja piezīmes',
  couleurLibre: 'Pielāgota krāsa',
  aucuneCamera: 'Nav atrasta neviena kamera',
  pourcentage: '{value}%',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Izpludināmie apgabali',
  flouChoisirZones: 'Izvēlēties izpludināmos apgabalus',
  zoneFloutee: 'Izpludināts apgabals',
  retirerZoneFloutee: 'Noņemt izpludināto apgabalu {number}',
  flouMaximum: {
    zero: 'Ne vairāk kā {count} apgabalu',
    one: 'Ne vairāk kā {count} apgabals',
    other: 'Ne vairāk kā {count} apgabali',
  },
  flouConsigne: 'Velciet, lai izvēlētos izpludināmos apgabalus',
  toutEffacer: 'Notīrīt visu',

  // Bubble.tsx
  bulleTitre: 'Kameras burbulis',
  afficherCamera: 'Rādīt kameru',
  tailleEtFormeBulle: 'Burbuļa izmērs un forma',
  tailleBulle: 'Burbuļa izmērs',
  reglagesCamera: 'Kameras iestatījumi',
  fermerPanneauCamera: 'Aizvērt kameras paneli',
  forme: 'Forma',
  filtre: 'Filtrs',
  arrierePlan: 'Fons',
  aucunArrierePlan: 'Bez fona',
  flouLeger: 'Viegls izplūdums',
  flouFort: 'Spēcīgs izplūdums',
  fondGrisClair: 'Gaiši pelēks fons',
  fondGris: 'Pelēks fons',
  fondNoir: 'Melns fons',
  imageArrierePlan: 'Fona attēls…',
  preparationDetourage: 'Sagatavo fona noņemšanu…',
  arrierePlansIndisponibles: 'Foni šajā datorā nav pieejami (nepieciešams grafikas paātrinājums).',
  effetMiroir: 'Spoguļattēls',

  // CameraStage.tsx
  cameraSeule: 'Tikai kamera',
  imageCamera: 'Kameras attēls',
  quitterPleinEcran: 'Iziet no pilnekrāna',
  pleinEcran: 'Pilnekrāns',

  // Controls.tsx
  controlesEnregistrement: 'Ieraksta vadīklas',
  arreterEtTerminer: 'Apturēt un pabeigt',
  reprendre: 'Atsākt',
  pause: 'Pauze',
  revenirEtRogner: 'Attīt un apgriezt',
  dureeEnregistree: 'Ierakstītais laiks',
  microMuetDetail: 'Skaņa netiek uztverta: pārbaudiet, vai mikrofons nav izslēgts vai atvienots.',
  microMuet: 'Mikrofons izslēgts?',
  ajouterRepere: 'Pievienot atzīmi',
  ajouterRepereRaccourci: 'Pievienot atzīmi ({keys})',
  repereAjoute: 'Pievienota atzīme {number}',
  dessinerEcran: 'Zīmēt uz ekrāna',
  recommencer: 'Sākt no jauna',
  annulerEtSupprimer: 'Atcelt un dzēst',

  // Draw.tsx
  dessinEcran: 'Zīmējums uz ekrāna',
  outilsDessin: 'Zīmēšanas rīki',

  // Notes.tsx
  notes: 'Piezīmes',
  terminer: 'Gatavs',
  modifier: 'Rediģēt',
  fermerNotes: 'Aizvērt piezīmes',
  texteNotes: 'Piezīmju teksts',
  notesExemple:
    '# Ievads\nRakstiet savas piezīmes šeit. Rindiņa, kas sākas ar #, kļūst par virsrakstu.',
  aucuneNote: 'Nav piezīmju. Izvēlieties „Rediģēt”, lai tās uzrakstītu.',
  pauseDefilement: 'Pauzēt ritināšanu',
  lancerDefilement: 'Sākt ritināšanu',
  vitesse: 'Ātrums',
  vitesseDefilement: 'Ritināšanas ātrums',

  // Ready.tsx
  videoPrete: 'Jūsu video ir gatavs',
  enregistreeLocalement: 'Saglabāts šajā datorā MP4 formātā.',
  afficherDansDossier: 'Rādīt mapē',
  ouvrirVideo: 'Atvērt video',
  partager: 'Kopīgot',
  refaireEnregistrement: 'Ierakstīt vēlreiz',
  finalisation: 'Pabeidz video…',
  conversionLocale: 'Konvertē uz MP4 šajā datorā.',
  conversionVideo: 'Video konvertēšana',

  // RecordZone.tsx
  choisirZone: 'Izvēlieties ierakstāmo apgabalu',
  zoneConsigne: 'Velciet, lai izvēlētos ierakstāmo apgabalu',

  // Studio.tsx
  fondStudio: 'Studijas fons',
  choisirFenetre: 'Izvēlieties ierakstāmo logu',
  choisirFenetreNommee: 'Izvēlēties „{name}”',
  enregistrerFenetreNommee: 'Ierakstīt logu „{name}”',
  fenetresOuvertes: 'Atvērtie logi',
  rechercheFenetres: 'Meklē logus…',
  fenetreConsigne: 'Novietojiet kursoru virs loga un noklikšķiniet, lai to ierakstītu',
  fenetreChoisie: 'Izvēlētais logs',

  // Trim.tsx
  secondesRognees: 'Apgriezts: {seconds} s',
  retablir: 'Atjaunot',
  reprendreEnregistrement: 'Atsākt ierakstu',
  rognerFin: 'Apgriezt ieraksta beigas',
  dureeARogner: 'Apgriežamais ilgums',
  quitter: 'Aizvērt',
  rognerResume: 'tiks apgrieztas · atjaunojamas līdz ieraksta beigām',
  rogner: 'Apgriezt',
} satisfies Catalog['enregistreur']
