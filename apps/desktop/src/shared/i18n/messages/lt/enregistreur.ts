import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Atšaukti',
  termine: 'Atlikta',
  fermer: 'Uždaryti',
  camera: 'Kamera',
  apercuCamera: 'Kameros peržiūra',
  niveauMicro: 'Mikrofono lygis',
  notesOrateur: 'Pranešėjo pastabos',
  couleurLibre: 'Pasirinktinė spalva',
  aucuneCamera: 'Kamera nerasta',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Suliejamos sritys',
  flouChoisirZones: 'Pasirinkti suliejamas sritis',
  zoneFloutee: 'Suliejama sritis',
  retirerZoneFloutee: 'Pašalinti suliejamą sritį {number}',
  flouMaximum: {
    one: 'Daugiausia {count} sritis',
    few: 'Daugiausia {count} sritys',
    many: 'Daugiausia {count} srities',
    other: 'Daugiausia {count} sričių',
  },
  flouConsigne: 'Vilkite, kad pasirinktumėte suliejamas sritis',
  toutEffacer: 'Išvalyti viską',

  // Bubble.tsx
  bulleTitre: 'Kameros burbulas',
  afficherCamera: 'Rodyti kamerą',
  tailleEtFormeBulle: 'Burbulo dydis ir forma',
  tailleBulle: 'Burbulo dydis',
  reglagesCamera: 'Kameros nustatymai',
  fermerPanneauCamera: 'Uždaryti kameros nustatymus',
  forme: 'Forma',
  filtre: 'Filtras',
  arrierePlan: 'Fonas',
  aucunArrierePlan: 'Be fono',
  flouLeger: 'Lengvas suliejimas',
  flouFort: 'Stiprus suliejimas',
  fondGrisClair: 'Šviesiai pilkas fonas',
  fondGris: 'Pilkas fonas',
  fondNoir: 'Juodas fonas',
  imageArrierePlan: 'Fono vaizdas…',
  preparationDetourage: 'Ruošiamas fono šalinimas…',
  arrierePlansIndisponibles:
    'Fonai šiame kompiuteryje nepasiekiami (reikia grafikos spartinimo).',
  effetMiroir: 'Veidrodinis vaizdas',

  // CameraStage.tsx
  cameraSeule: 'Tik kamera',
  imageCamera: 'Kameros vaizdas',
  quitterPleinEcran: 'Išeiti iš viso ekrano',
  pleinEcran: 'Visas ekranas',

  // Controls.tsx
  controlesEnregistrement: 'Įrašymo valdikliai',
  arreterEtTerminer: 'Sustabdyti ir baigti',
  reprendre: 'Tęsti',
  pause: 'Pristabdyti',
  revenirEtRogner: 'Atsukti ir apkirpti',
  dureeEnregistree: 'Įrašyta trukmė',
  microMuetDetail:
    'Garso negaunama: patikrinkite, ar mikrofonas neišjungtas ir neatjungtas.',
  microMuet: 'Mikrofonas nutildytas?',
  ajouterRepere: 'Pridėti žymeklį',
  ajouterRepereRaccourci: 'Pridėti žymeklį ({keys})',
  repereAjoute: 'Pridėtas žymeklis {number}',
  dessinerEcran: 'Piešti ekrane',
  recommencer: 'Pradėti iš naujo',
  annulerEtSupprimer: 'Atšaukti ir ištrinti',

  // Draw.tsx
  dessinEcran: 'Piešimas ekrane',
  outilsDessin: 'Piešimo įrankiai',

  // Notes.tsx
  notes: 'Pastabos',
  terminer: 'Baigti',
  modifier: 'Redaguoti',
  fermerNotes: 'Uždaryti pastabas',
  texteNotes: 'Pastabų tekstas',
  notesExemple: '# Įžanga\nČia rašykite pastabas. Eilutė, prasidedanti #, tampa antrašte.',
  aucuneNote: 'Pastabų nėra. Pasirinkite „Redaguoti“, kad jas parašytumėte.',
  pauseDefilement: 'Pristabdyti slinkimą',
  lancerDefilement: 'Pradėti slinkimą',
  vitesse: 'Greitis',
  vitesseDefilement: 'Slinkimo greitis',

  // Ready.tsx
  videoPrete: 'Jūsų vaizdo įrašas paruoštas',
  enregistreeLocalement: 'Išsaugota šiame kompiuteryje MP4 formatu.',
  afficherDansDossier: 'Rodyti aplanke',
  ouvrirVideo: 'Atidaryti vaizdo įrašą',
  partager: 'Bendrinti',
  refaireEnregistrement: 'Įrašyti iš naujo',
  finalisation: 'Baigiamas ruošti vaizdo įrašas…',
  conversionLocale: 'Konvertuojama į MP4 šiame kompiuteryje.',
  conversionVideo: 'Vaizdo įrašo konvertavimas',

  // RecordZone.tsx
  choisirZone: 'Pasirinkite įrašomą sritį',
  zoneConsigne: 'Vilkite, kad pasirinktumėte įrašomą sritį',

  // Studio.tsx
  fondStudio: 'Studijos fonas',
  choisirFenetre: 'Pasirinkite įrašomą langą',
  choisirFenetreNommee: 'Pasirinkti „{name}“',
  enregistrerFenetreNommee: 'Įrašyti langą „{name}“',
  fenetresOuvertes: 'Atidaryti langai',
  rechercheFenetres: 'Ieškoma langų…',
  fenetreConsigne: 'Užveskite žymiklį ant lango, tada spustelėkite, kad jį įrašytumėte',
  fenetreChoisie: 'Pasirinktas langas',

  // Trim.tsx
  secondesRognees: 'Apkirpta {seconds} s',
  retablir: 'Atkurti',
  reprendreEnregistrement: 'Tęsti įrašymą',
  rognerFin: 'Apkirpti įrašo pabaigą',
  dureeARogner: 'Apkerpama trukmė',
  quitter: 'Uždaryti',
  rognerResume: 'bus apkirpta · galima atkurti iki įrašymo pabaigos',
  rogner: 'Apkirpti',
} satisfies Catalog['enregistreur']
