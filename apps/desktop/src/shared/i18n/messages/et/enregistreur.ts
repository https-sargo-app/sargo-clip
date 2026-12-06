import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Tühista',
  termine: 'Valmis',
  fermer: 'Sulge',
  camera: 'Kaamera',
  apercuCamera: 'Kaamera eelvaade',
  niveauMicro: 'Mikrofoni tase',
  notesOrateur: 'Esineja märkmed',
  couleurLibre: 'Kohandatud värv',
  aucuneCamera: 'Kaamerat ei leitud',
  pourcentage: '{value}%',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Hägustatavad alad',
  flouChoisirZones: 'Vali hägustatavad alad',
  zoneFloutee: 'Hägustatud ala',
  retirerZoneFloutee: 'Eemalda hägustatud ala {number}',
  flouMaximum: { one: 'Kuni {count} ala', other: 'Kuni {count} ala' },
  flouConsigne: 'Lohista, et valida hägustatavad alad',
  toutEffacer: 'Tühjenda kõik',

  // Bubble.tsx
  bulleTitre: 'Kaameramull',
  afficherCamera: 'Kuva kaamera',
  tailleEtFormeBulle: 'Mulli suurus ja kuju',
  tailleBulle: 'Mulli suurus',
  reglagesCamera: 'Kaamera seaded',
  fermerPanneauCamera: 'Sulge kaamera paneel',
  forme: 'Kuju',
  filtre: 'Filter',
  arrierePlan: 'Taust',
  aucunArrierePlan: 'Taust puudub',
  flouLeger: 'Kerge hägustus',
  flouFort: 'Tugev hägustus',
  fondGrisClair: 'Helehall taust',
  fondGris: 'Hall taust',
  fondNoir: 'Must taust',
  imageArrierePlan: 'Taustapilt…',
  preparationDetourage: 'Tausta eemaldamise ettevalmistamine…',
  arrierePlansIndisponibles: 'Taustad pole selles arvutis saadaval (vajalik on graafikakiirendus).',
  effetMiroir: 'Peegeldus',

  // CameraStage.tsx
  cameraSeule: 'Ainult kaamera',
  imageCamera: 'Kaamerapilt',
  quitterPleinEcran: 'Välju täisekraanist',
  pleinEcran: 'Täisekraan',

  // Controls.tsx
  controlesEnregistrement: 'Lindistamise juhtnupud',
  arreterEtTerminer: 'Peata ja lõpeta',
  reprendre: 'Jätka',
  pause: 'Paus',
  revenirEtRogner: 'Keri tagasi ja kärbi',
  dureeEnregistree: 'Lindistatud aeg',
  microMuetDetail:
    'Heli ei tuvastatud: kontrolli, et mikrofon poleks vaigistatud ega lahti ühendatud.',
  microMuet: 'Mikrofon vaigistatud?',
  ajouterRepere: 'Lisa marker',
  ajouterRepereRaccourci: 'Lisa marker ({keys})',
  repereAjoute: 'Marker {number} lisatud',
  dessinerEcran: 'Joonista ekraanile',
  recommencer: 'Alusta uuesti',
  annulerEtSupprimer: 'Tühista ja kustuta',

  // Draw.tsx
  dessinEcran: 'Ekraanile joonistamine',
  outilsDessin: 'Joonistustööriistad',

  // Notes.tsx
  notes: 'Märkmed',
  terminer: 'Valmis',
  modifier: 'Muuda',
  fermerNotes: 'Sulge märkmed',
  texteNotes: 'Märkmete tekst',
  notesExemple:
    '# Sissejuhatus\nKirjuta oma märkmed siia. Märgiga # algav rida muutub pealkirjaks.',
  aucuneNote: 'Märkmeid pole. Nende kirjutamiseks vali „Muuda“.',
  pauseDefilement: 'Peata kerimine',
  lancerDefilement: 'Alusta kerimist',
  vitesse: 'Kiirus',
  vitesseDefilement: 'Kerimiskiirus',

  // Ready.tsx
  videoPrete: 'Sinu video on valmis',
  enregistreeLocalement: 'Salvestatud selles arvutis MP4-vormingus.',
  afficherDansDossier: 'Kuva kaustas',
  ouvrirVideo: 'Ava video',
  partager: 'Jaga',
  refaireEnregistrement: 'Lindista uuesti',
  finalisation: 'Video viimistlemine…',
  conversionLocale: 'Teisendamine MP4-vormingusse selles arvutis.',
  conversionVideo: 'Video teisendamine',

  // RecordZone.tsx
  choisirZone: 'Vali lindistatav ala',
  zoneConsigne: 'Lohista, et valida lindistatav ala',

  // Studio.tsx
  fondStudio: 'Stuudio taust',
  choisirFenetre: 'Vali lindistatav aken',
  choisirFenetreNommee: 'Vali „{name}“',
  enregistrerFenetreNommee: 'Lindista aken „{name}“',
  fenetresOuvertes: 'Avatud aknad',
  rechercheFenetres: 'Akende otsimine…',
  fenetreConsigne: 'Liigu kursoriga akna kohale ja klõpsa selle lindistamiseks',
  fenetreChoisie: 'Valitud aken',

  // Trim.tsx
  secondesRognees: '{seconds} s kärbitud',
  retablir: 'Taasta',
  reprendreEnregistrement: 'Jätka lindistamist',
  rognerFin: 'Kärbi lindistuse lõppu',
  dureeARogner: 'Kärbitav kestus',
  quitter: 'Sulge',
  rognerResume: 'kärbitakse · taastatav kuni lindistamise lõpuni',
  rogner: 'Kärbi',
} satisfies Catalog['enregistreur']
