import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Postavke',
  ongletGeneral: 'Općenito',
  ongletEnregistrement: 'Snimanje',
  ongletSousTitres: 'Titlovi',
  ongletDonnees: 'Podaci',
  ongletAPropos: 'O aplikaciji',
  enregistrer: 'Spremi',
  annuler: 'Odustani',
  supprimer: 'Izbriši',
  modificationsEnregistrees: 'Promjene spremljene',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Jezik',
  langueOrdinateur: 'Jezik računala',
  langueRedemarrage: 'Novi se jezik primjenjuje nakon ponovnog pokretanja aplikacije Sargo Clip.',
  redemarrerMaintenant: 'Ponovno pokreni sada',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Mapa za dijeljenje',
  partageLead:
    'Sinkronizirana mapa (OneDrive, Google Drive, Dropbox, iCloud…) u koju „Pošalji u moju mapu za dijeljenje“ kopira vaše videozapise.',
  aucunDossier: 'Nije odabrana mapa.',
  changerDossier: 'Promijeni mapu…',
  choisirDossier: 'Odaberi mapu…',
  retirer: 'Ukloni',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Ažuriranja',
  majLead: 'Nove verzije objavljuju se na GitHub stranici projekta.',
  majAuDemarrage: 'Provjeri pri pokretanju',
  majAuDemarrageAide: 'Traži se samo broj najnovije verzije; ne šalju se nikakvi podaci.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Snimanje',
  recLead: 'Postavke koje se primjenjuju na svaku novu snimku.',
  qualiteVideo: 'Kvaliteta videozapisa',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: razlučivost zaslona, do 1440p. 4K stvara veće datoteke.',
  compteARebours: 'Odbrojavanje',
  compteAReboursAide: 'Tri sekunde prije početka',
  inverserCamera: 'Zrcali kameru',
  inverserCameraAide: 'Zrcalni prikaz u oblačiću',
  sonOrdinateur: 'Zvuk računala',
  sonOrdinateurAide: 'Snima se uz mikrofon (videozapisi, glazba, obavijesti)',
  surlignerClics: 'Istakni klikove',
  surlignerClicsAideMac: 'U načinu Zaslon ili Područje. macOS traži dozvolu „Nadzor unosa“.',
  surlignerClicsAide: 'U načinu Zaslon ili Područje: crveni krug pri svakom kliku',
  zoomClics: 'Zumiranje na klikove',
  zoomClicsAide: 'U načinu Zaslon ili Područje: zumiranja vam se predlažu pri montaži',
  masquerIcones: 'Sakrij ikone radne površine',
  masquerIconesAide: 'Tijekom snimanja; vraćaju se nakon zaustavljanja',
  raccourcisTitre: 'Tipkovni prečaci',
  raccourciDemarrer: 'Pokreni / zaustavi',
  raccourciRepere: 'Dodaj marker (tijekom snimanja)',
  raccourciCapture: 'Snimka zaslona',
  raccourciRechercher: 'Pretraži',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Titlovi',
  sousTitresLead: 'Transkripcija na ovom računalu, bez slanja zvuka.',
  genererAuto: 'Generiraj automatski',
  genererAutoAide: 'Čim snimanje završi, nakon što se model instalira',
  langueParlee: 'Govorni jezik',
  detecter: 'Prepoznaj',
  langueFr: 'Francuski',
  langueEn: 'Engleski',
  langueEs: 'Španjolski',
  langueDe: 'Njemački',
  langueIt: 'Talijanski',
  languePt: 'Portugalski',
  langueNl: 'Nizozemski',
  langueAr: 'Arapski',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Model za transkripciju izbrisan',
  modeleTitre: 'Model za transkripciju',
  modeleLead: 'Whisper, preuzima se samo jednom, a zatim se koristi izvanmrežno.',
  modeleTelechargement: 'Preuzimanje: {received} od {total}',
  modeleProgression: 'Preuzimanje modela',
  annulerTelechargement: 'Otkaži preuzimanje',
  modeleInstalle: 'Instalirano · {size}',
  supprimerModele: 'Izbriši model…',
  modeleNonInstalle: 'Nije instalirano · {size} za preuzimanje',
  telechargerModele: 'Preuzmi model',
  supprimerModeleTitre: 'Izbrisati model za transkripciju?',
  supprimerModeleTexte:
    'Već izrađeni titlovi ostaju sačuvani. Za transkripciju novih videozapisa morat ćete ponovno preuzeti model ({size}).',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Pohrana',
  stockageLead: 'Vaši videozapisi ostaju na ovom računalu.',
  stockageUtilise: {
    one: '{size} iskorišteno · {count} videozapis',
    few: '{size} iskorišteno · {count} videozapisa',
    other: '{size} iskorišteno · {count} videozapisa',
  },
  ouvrirDossier: 'Otvori mapu',
  conservationTitre: 'Zadržavanje',
  conservationLead:
    'Arhivirani videozapisi nakon tog razdoblja prelaze u smeće, a zatim se brišu 30 dana kasnije.',
  conservationLabel: 'Zadržavanje arhiviranih videozapisa',
  conservation6Mois: '6 mjeseci',
  conservation1An: '1 godina',
  conservation2Ans: '2 godine',
  conservationJamais: 'Nikad',

  // screens/reglages/Reglages.tsx — About
  version: 'Verzija {version}',
  licenceTexte:
    'Besplatna aplikacija otvorenog koda koju objavljuje Sargo Digital pod licencom Apache 2.0.',
  redemarrerInstaller: 'Ponovno pokreni i instaliraj',
  ouvrirPageProjet: 'Otvori stranicu projekta',
  rechercherMaj: 'Potraži ažuriranja',
  licencesTitre: 'Licence i izvorni kôd',
  licencesLead:
    'Sargo Clip temelji se na softveru otvorenog koda, uključujući Electron, FFmpeg (licenca GPL) i ONNX Runtime. Dostupan je izvorni kôd aplikacije i FFmpeg-a.',
  voirLicences: 'Prikaži licence',
  codeSource: 'Izvorni kôd',
  confidentialiteTitre: 'Privatnost',
  confidentialiteLead:
    'Bez računa, bez statistike korištenja. Vaši videozapisi, transkripcije i postavke ostaju na ovom računalu. Internet se koristi samo za preuzimanje modela za transkripciju (ako to prihvatite) i za traženje ažuriranja (može se isključiti).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Od pokretanja nije bilo traženja ažuriranja.',
  majEtatRecherche: 'Traženje nove verzije…',
  majEtatAJour: 'Imate najnoviju verziju.',
  majEtatDisponible: 'Dostupna je verzija {version}, preuzimanje…',
  majEtatTelechargement: 'Preuzimanje verzije {version}: {percent} %',
  majEtatPrete:
    'Verzija {version} je spremna. Ponovno pokrenite aplikaciju da biste je instalirali.',
  majEtatNonPrisEnCharge:
    'Automatska ažuriranja dostupna su u instaliranoj aplikaciji. Nove verzije mogu se preuzeti sa stranice projekta.',
} satisfies Catalog['reglages']
