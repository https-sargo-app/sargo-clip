import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Nastavenia',
  ongletGeneral: 'Všeobecné',
  ongletEnregistrement: 'Nahrávanie',
  ongletSousTitres: 'Titulky',
  ongletDonnees: 'Údaje',
  ongletAPropos: 'O aplikácii',
  enregistrer: 'Uložiť',
  annuler: 'Zrušiť',
  supprimer: 'Odstrániť',
  modificationsEnregistrees: 'Zmeny uložené',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Jazyk',
  langueOrdinateur: 'Jazyk počítača',
  langueRedemarrage: 'Nový jazyk sa použije po reštarte Sargo Clip.',
  redemarrerMaintenant: 'Reštartovať teraz',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Priečinok na zdieľanie',
  partageLead:
    'Synchronizovaný priečinok (OneDrive, Google Drive, Dropbox, iCloud…), do ktorého „Odoslať do môjho priečinka na zdieľanie“ kopíruje vaše videá.',
  aucunDossier: 'Nie je vybraný žiadny priečinok.',
  changerDossier: 'Zmeniť priečinok…',
  choisirDossier: 'Vybrať priečinok…',
  retirer: 'Odstrániť',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Aktualizácie',
  majLead: 'Nové verzie sa zverejňujú na stránke projektu na GitHube.',
  majAuDemarrage: 'Hľadať pri spustení',
  majAuDemarrageAide: 'Zisťuje sa iba číslo najnovšej verzie; neodosielajú sa žiadne údaje.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Nahrávanie',
  recLead: 'Nastavenia použité pri každej novej nahrávke.',
  qualiteVideo: 'Kvalita videa',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: rozlíšenie obrazovky, najviac 1440p. 4K vytvára väčšie súbory.',
  compteARebours: 'Odpočítavanie',
  compteAReboursAide: 'Tri sekundy pred začiatkom',
  inverserCamera: 'Zrkadliť kameru',
  inverserCameraAide: 'Zrkadlový obraz v bubline',
  sonOrdinateur: 'Zvuk počítača',
  sonOrdinateurAide: 'Nahráva sa spolu s mikrofónom (videá, hudba, upozornenia)',
  surlignerClics: 'Zvýrazniť kliknutia',
  surlignerClicsAideMac:
    'V režime Obrazovka alebo Oblasť. macOS požiada o povolenie „Monitorovanie vstupu“.',
  surlignerClicsAide: 'V režime Obrazovka alebo Oblasť: červený krúžok pri každom kliknutí',
  zoomClics: 'Priblíženie na kliknutia',
  zoomClicsAide: 'V režime Obrazovka alebo Oblasť: priblíženia navrhnuté pri strihu',
  masquerIcones: 'Skryť ikony na ploche',
  masquerIconesAide: 'Počas nahrávania; po zastavení sa vrátia',
  raccourcisTitre: 'Klávesové skratky',
  raccourciDemarrer: 'Spustiť / zastaviť',
  raccourciRepere: 'Pridať značku (počas nahrávania)',
  raccourciCapture: 'Snímka obrazovky',
  raccourciRechercher: 'Hľadať',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Titulky',
  sousTitresLead: 'Prepis v tomto počítači, bez odosielania zvuku.',
  genererAuto: 'Vytvárať automaticky',
  genererAutoAide: 'Hneď po skončení nahrávania, keď je model nainštalovaný',
  langueParlee: 'Hovorený jazyk',
  detecter: 'Rozpoznať',
  langueFr: 'Francúzština',
  langueEn: 'Angličtina',
  langueEs: 'Španielčina',
  langueDe: 'Nemčina',
  langueIt: 'Taliančina',
  languePt: 'Portugalčina',
  langueNl: 'Holandčina',
  langueAr: 'Arabčina',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Model na prepis odstránený',
  modeleTitre: 'Model na prepis',
  modeleLead: 'Whisper, stiahnutý iba raz a potom používaný offline.',
  modeleTelechargement: 'Sťahovanie: {received} z {total}',
  modeleProgression: 'Sťahovanie modelu',
  annulerTelechargement: 'Zrušiť sťahovanie',
  modeleInstalle: 'Nainštalovaný · {size}',
  supprimerModele: 'Odstrániť model…',
  modeleNonInstalle: 'Nenainštalovaný · {size} na stiahnutie',
  telechargerModele: 'Stiahnuť model',
  supprimerModeleTitre: 'Odstrániť model na prepis?',
  supprimerModeleTexte:
    'Už vytvorené titulky sa zachovajú. Na prepis nových videí bude potrebné model znova stiahnuť ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Úložisko',
  stockageLead: 'Vaše videá zostávajú v tomto počítači.',
  stockageUtilise: {
    one: 'Využité {size} · {count} video',
    few: 'Využité {size} · {count} videá',
    many: 'Využité {size} · {count} videa',
    other: 'Využité {size} · {count} videí',
  },
  ouvrirDossier: 'Otvoriť priečinok',
  conservationTitre: 'Uchovávanie',
  conservationLead:
    'Archivované videá sa po tomto čase presunú do koša a o 30 dní neskôr sa vymažú.',
  conservationLabel: 'Uchovávanie archivovaných videí',
  conservation6Mois: '6 mesiacov',
  conservation1An: '1 rok',
  conservation2Ans: '2 roky',
  conservationJamais: 'Nikdy',

  // screens/reglages/Reglages.tsx — About
  version: 'Verzia {version}',
  licenceTexte:
    'Slobodná a bezplatná aplikácia, ktorú vydáva Sargo Digital pod licenciou Apache 2.0.',
  redemarrerInstaller: 'Reštartovať a nainštalovať',
  ouvrirPageProjet: 'Otvoriť stránku projektu',
  rechercherMaj: 'Vyhľadať aktualizácie',
  licencesTitre: 'Licencie a zdrojový kód',
  licencesLead:
    'Sargo Clip využíva slobodný softvér, okrem iného Electron, FFmpeg (licencia GPL) a ONNX Runtime. Zdrojový kód aplikácie aj FFmpeg je k dispozícii.',
  voirLicences: 'Zobraziť licencie',
  codeSource: 'Zdrojový kód',
  confidentialiteTitre: 'Súkromie',
  confidentialiteLead:
    'Žiadny účet, žiadne štatistiky používania. Vaše videá, prepisy a nastavenia zostávajú v tomto počítači. Internet slúži iba na stiahnutie modelu na prepis (ak súhlasíte) a na hľadanie aktualizácií (dá sa vypnúť).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Od spustenia sa aktualizácie nehľadali.',
  majEtatRecherche: 'Hľadá sa nová verzia…',
  majEtatAJour: 'Máte najnovšiu verziu.',
  majEtatDisponible: 'K dispozícii je verzia {version}, sťahuje sa…',
  majEtatTelechargement: 'Sťahovanie verzie {version}: {percent} %',
  majEtatPrete: 'Verzia {version} je pripravená. Nainštalujete ju reštartom.',
  majEtatNonPrisEnCharge:
    'Automatické aktualizácie sú k dispozícii v nainštalovanej aplikácii. Nové verzie si môžete stiahnuť zo stránky projektu.',
} satisfies Catalog['reglages']
