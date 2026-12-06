import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Beállítások',
  ongletGeneral: 'Általános',
  ongletEnregistrement: 'Felvétel',
  ongletSousTitres: 'Feliratok',
  ongletDonnees: 'Adatok',
  ongletAPropos: 'Névjegy',
  enregistrer: 'Mentés',
  annuler: 'Mégse',
  supprimer: 'Törlés',
  modificationsEnregistrees: 'Módosítások mentve',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Nyelv',
  langueOrdinateur: 'A számítógép nyelve',
  langueRedemarrage: 'Az új nyelv a Sargo Clip újraindítása után lép életbe.',
  redemarrerMaintenant: 'Újraindítás most',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Megosztási mappa',
  partageLead:
    'Szinkronizált mappa (OneDrive, Google Drive, Dropbox, iCloud…), ahová a „Küldés a megosztási mappába” a videókat másolja.',
  aucunDossier: 'Nincs kiválasztott mappa.',
  changerDossier: 'Másik mappa…',
  choisirDossier: 'Mappa kiválasztása…',
  retirer: 'Eltávolítás',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Frissítések',
  majLead: 'Az új verziók a projekt GitHub-oldalán jelennek meg.',
  majAuDemarrage: 'Keresés indításkor',
  majAuDemarrageAide: 'Csak a legújabb verziószámot kérdezzük le; semmilyen adatot nem küldünk.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Felvétel',
  recLead: 'Minden új felvételre érvényes beállítások.',
  qualiteVideo: 'Videóminőség',
  qualiteAuto: 'Automatikus',
  qualiteAide:
    'Automatikus: a képernyő felbontása, legfeljebb 1440p. A 4K nagyobb fájlokat eredményez.',
  compteARebours: 'Visszaszámlálás',
  compteAReboursAide: 'Három másodperc a kezdés előtt',
  inverserCamera: 'Kamera tükrözése',
  inverserCameraAide: 'Tükrözött kép a buborékban',
  sonOrdinateur: 'Számítógép hangja',
  sonOrdinateurAide: 'A mikrofonnal együtt rögzítve (videók, zene, értesítések)',
  surlignerClics: 'Kattintások kiemelése',
  surlignerClicsAideMac: 'Képernyő vagy Terület módban. A macOS „Bemenetfigyelés” engedélyt kér.',
  surlignerClicsAide: 'Képernyő vagy Terület módban: piros kör minden kattintásnál',
  zoomClics: 'Nagyítás kattintásra',
  zoomClicsAide: 'Képernyő vagy Terület módban: szerkesztéskor nagyításokat javaslunk',
  masquerIcones: 'Asztali ikonok elrejtése',
  masquerIconesAide: 'Felvétel közben; leállításkor visszatérnek',
  raccourcisTitre: 'Billentyűparancsok',
  raccourciDemarrer: 'Indítás / leállítás',
  raccourciRepere: 'Jelölő hozzáadása (felvétel közben)',
  raccourciCapture: 'Képernyőkép',
  raccourciRechercher: 'Keresés',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Feliratok',
  sousTitresLead: 'Átírás ezen a számítógépen, a hang elküldése nélkül.',
  genererAuto: 'Automatikus létrehozás',
  genererAutoAide: 'A felvétel végén, ha a modell telepítve van',
  langueParlee: 'Beszélt nyelv',
  detecter: 'Felismerés',
  langueFr: 'Francia',
  langueEn: 'Angol',
  langueEs: 'Spanyol',
  langueDe: 'Német',
  langueIt: 'Olasz',
  languePt: 'Portugál',
  langueNl: 'Holland',
  langueAr: 'Arab',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Átírási modell törölve',
  modeleTitre: 'Átírási modell',
  modeleLead: 'Whisper: egyszer kell letölteni, utána internet nélkül működik.',
  modeleTelechargement: 'Letöltés: {received} / {total}',
  modeleProgression: 'Modell letöltése',
  annulerTelechargement: 'Letöltés megszakítása',
  modeleInstalle: 'Telepítve · {size}',
  supprimerModele: 'Modell törlése…',
  modeleNonInstalle: 'Nincs telepítve · {size} letöltendő',
  telechargerModele: 'Modell letöltése',
  supprimerModeleTitre: 'Törli az átírási modellt?',
  supprimerModeleTexte:
    'A már elkészült feliratok megmaradnak. Új videók átírásához újra le kell tölteni a modellt ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Tárhely',
  stockageLead: 'A videói ezen a számítógépen maradnak.',
  stockageUtilise: {
    one: '{size} foglalt · {count} videó',
    other: '{size} foglalt · {count} videó',
  },
  ouvrirDossier: 'Mappa megnyitása',
  conservationTitre: 'Megőrzés',
  conservationLead:
    'Az archivált videók ennyi idő után a kukába kerülnek, majd 30 nappal később véglegesen törlődnek.',
  conservationLabel: 'Archivált videók megőrzése',
  conservation6Mois: '6 hónap',
  conservation1An: '1 év',
  conservation2Ans: '2 év',
  conservationJamais: 'Soha',

  // screens/reglages/Reglages.tsx — About
  version: 'Verzió: {version}',
  licenceTexte:
    'Szabad és ingyenes alkalmazás, amelyet a Sargo Digital ad ki az Apache 2.0 licenc alatt.',
  redemarrerInstaller: 'Újraindítás és telepítés',
  ouvrirPageProjet: 'Projektoldal megnyitása',
  rechercherMaj: 'Frissítések keresése',
  licencesTitre: 'Licencek és forráskód',
  licencesLead:
    'A Sargo Clip szabad szoftverekre épül, többek között az Electronra, az FFmpegre (GPL-licenc) és az ONNX Runtime-ra. Az alkalmazás és az FFmpeg forráskódja elérhető.',
  voirLicences: 'Licencek megtekintése',
  codeSource: 'Forráskód',
  confidentialiteTitre: 'Adatvédelem',
  confidentialiteLead:
    'Nincs fiók, nincs használati statisztika. A videói, átiratai és beállításai ezen a számítógépen maradnak. Az internetet csak az átírási modell letöltésére (ha elfogadja) és a frissítések keresésére (kikapcsolható) használjuk.',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Indítás óta nem volt frissítéskeresés.',
  majEtatRecherche: 'Új verzió keresése…',
  majEtatAJour: 'A legújabb verziót használja.',
  majEtatDisponible: 'Elérhető új verzió: {version}, letöltés…',
  majEtatTelechargement: 'Verzió letöltése ({version}): {percent}%',
  majEtatPrete: 'Telepítésre kész verzió: {version}. A telepítéshez indítsa újra az alkalmazást.',
  majEtatNonPrisEnCharge:
    'Az automatikus frissítés a telepített alkalmazásban érhető el. Az új verziók a projektoldalról tölthetők le.',
} satisfies Catalog['reglages']
