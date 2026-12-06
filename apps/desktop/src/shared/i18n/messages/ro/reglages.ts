import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Setări',
  ongletGeneral: 'General',
  ongletEnregistrement: 'Înregistrare',
  ongletSousTitres: 'Subtitrări',
  ongletDonnees: 'Date',
  ongletAPropos: 'Despre',
  enregistrer: 'Salvează',
  annuler: 'Anulează',
  supprimer: 'Șterge',
  modificationsEnregistrees: 'Modificări salvate',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Limbă',
  langueOrdinateur: 'Limba computerului',
  langueRedemarrage: 'Noua limbă se aplică la repornirea Sargo Clip.',
  redemarrerMaintenant: 'Repornește acum',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Dosar de partajare',
  partageLead:
    'Dosar sincronizat (OneDrive, Google Drive, Dropbox, iCloud…) în care „Trimite în dosarul de partajare” copiază videoclipurile.',
  aucunDossier: 'Niciun dosar ales.',
  changerDossier: 'Schimbă dosarul…',
  choisirDossier: 'Alege un dosar…',
  retirer: 'Elimină',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Actualizări',
  majLead: 'Versiunile noi sunt publicate pe pagina GitHub a proiectului.',
  majAuDemarrage: 'Caută la pornire',
  majAuDemarrageAide: 'Se solicită doar numărul ultimei versiuni; nu se trimit date.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Înregistrare',
  recLead: 'Setări aplicate fiecărei înregistrări noi.',
  qualiteVideo: 'Calitate video',
  qualiteAuto: 'Automat',
  qualiteAide: 'Automat: rezoluția ecranului, până la 1440p. 4K produce fișiere mai mari.',
  compteARebours: 'Numărătoare inversă',
  compteAReboursAide: 'Trei secunde înainte de început',
  inverserCamera: 'Oglindește camera',
  inverserCameraAide: 'Efect de oglindă pe bulă',
  sonOrdinateur: 'Sunetul computerului',
  sonOrdinateurAide: 'Înregistrat împreună cu microfonul (videoclipuri, muzică, notificări)',
  surlignerClics: 'Evidențiază clicurile',
  surlignerClicsAideMac:
    'În modul Ecran sau Zonă. macOS cere permisiunea „Monitorizarea intrărilor”.',
  surlignerClicsAide: 'În modul Ecran sau Zonă: un cerc roșu la fiecare clic',
  zoomClics: 'Zoom pe clicuri',
  zoomClicsAide: 'În modul Ecran sau Zonă: vi se propun zoomuri la montaj',
  masquerIcones: 'Ascunde pictogramele de pe desktop',
  masquerIconesAide: 'În timpul înregistrării; revin la oprire',
  raccourcisTitre: 'Comenzi rapide de la tastatură',
  raccourciDemarrer: 'Pornește / oprește',
  raccourciRepere: 'Adaugă un marcaj (în timpul înregistrării)',
  raccourciCapture: 'Captură de ecran',
  raccourciRechercher: 'Caută',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Subtitrări',
  sousTitresLead: 'Transcriere pe acest computer, fără a trimite sunetul.',
  genererAuto: 'Generează automat',
  genererAutoAide: 'La finalul înregistrării, după instalarea modelului',
  langueParlee: 'Limba vorbită',
  detecter: 'Detectează',
  langueFr: 'Franceză',
  langueEn: 'Engleză',
  langueEs: 'Spaniolă',
  langueDe: 'Germană',
  langueIt: 'Italiană',
  languePt: 'Portugheză',
  langueNl: 'Neerlandeză',
  langueAr: 'Arabă',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Modelul de transcriere a fost șters',
  modeleTitre: 'Model de transcriere',
  modeleLead: 'Whisper, descărcat o singură dată, apoi folosit fără conexiune.',
  modeleTelechargement: 'Descărcare: {received} din {total}',
  modeleProgression: 'Descărcarea modelului',
  annulerTelechargement: 'Anulează descărcarea',
  modeleInstalle: 'Instalat · {size}',
  supprimerModele: 'Șterge modelul…',
  modeleNonInstalle: 'Neinstalat · {size} de descărcat',
  telechargerModele: 'Descarcă modelul',
  supprimerModeleTitre: 'Ștergeți modelul de transcriere?',
  supprimerModeleTexte:
    'Subtitrările deja create se păstrează. Va trebui să descărcați din nou modelul ({size}) pentru a transcrie videoclipuri noi.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Stocare',
  stockageLead: 'Videoclipurile rămân pe acest computer.',
  stockageUtilise: {
    one: 'Utilizat: {size} · {count} videoclip',
    few: 'Utilizat: {size} · {count} videoclipuri',
    other: 'Utilizat: {size} · {count} de videoclipuri',
  },
  ouvrirDossier: 'Deschide dosarul',
  conservationTitre: 'Păstrare',
  conservationLead:
    'Videoclipurile arhivate ajung în coș după această perioadă, apoi sunt șterse 30 de zile mai târziu.',
  conservationLabel: 'Păstrarea videoclipurilor arhivate',
  conservation6Mois: '6 luni',
  conservation1An: '1 an',
  conservation2Ans: '2 ani',
  conservationJamais: 'Niciodată',

  // screens/reglages/Reglages.tsx — About
  version: 'Versiunea {version}',
  licenceTexte: 'Aplicație liberă și gratuită, publicată de Sargo Digital sub licența Apache 2.0.',
  redemarrerInstaller: 'Repornește și instalează',
  ouvrirPageProjet: 'Deschide pagina proiectului',
  rechercherMaj: 'Caută actualizări',
  licencesTitre: 'Licențe și cod sursă',
  licencesLead:
    'Sargo Clip se bazează pe software liber, inclusiv Electron, FFmpeg (licență GPL) și ONNX Runtime. Codul sursă al aplicației și cel al FFmpeg sunt disponibile.',
  voirLicences: 'Vezi licențele',
  codeSource: 'Cod sursă',
  confidentialiteTitre: 'Confidențialitate',
  confidentialiteLead:
    'Fără cont, fără statistici de utilizare. Videoclipurile, transcrierile și setările dvs. rămân pe acest computer. Internetul este folosit doar pentru a descărca modelul de transcriere (dacă acceptați) și pentru a căuta actualizări (se poate dezactiva).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Nicio căutare de actualizări de la pornire.',
  majEtatRecherche: 'Se caută o versiune nouă…',
  majEtatAJour: 'Aveți cea mai recentă versiune.',
  majEtatDisponible: 'Versiunea {version} este disponibilă, se descarcă…',
  majEtatTelechargement: 'Se descarcă versiunea {version}: {percent}%',
  majEtatPrete: 'Versiunea {version} este pregătită. Reporniți pentru a o instala.',
  majEtatNonPrisEnCharge:
    'Actualizările automate sunt disponibile în aplicația instalată. Versiunile noi se descarcă de pe pagina proiectului.',
} satisfies Catalog['reglages']
