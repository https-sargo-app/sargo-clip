import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Inställningar',
  ongletGeneral: 'Allmänt',
  ongletEnregistrement: 'Inspelning',
  ongletSousTitres: 'Undertexter',
  ongletDonnees: 'Data',
  ongletAPropos: 'Om',
  enregistrer: 'Spara',
  annuler: 'Avbryt',
  supprimer: 'Radera',
  modificationsEnregistrees: 'Ändringarna har sparats',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Språk',
  langueOrdinateur: 'Datorns språk',
  langueRedemarrage: 'Det nya språket används när Sargo Clip startas om.',
  redemarrerMaintenant: 'Starta om nu',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Delningsmapp',
  partageLead:
    'Synkroniserad mapp (OneDrive, Google Drive, Dropbox, iCloud…) dit ”Skicka till min delningsmapp” kopierar dina videor.',
  aucunDossier: 'Ingen mapp vald.',
  changerDossier: 'Byt mapp…',
  choisirDossier: 'Välj en mapp…',
  retirer: 'Ta bort',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Uppdateringar',
  majLead: 'Nya versioner publiceras på projektets GitHub-sida.',
  majAuDemarrage: 'Sök vid start',
  majAuDemarrageAide: 'Endast numret på den senaste versionen hämtas; inga data skickas.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Inspelning',
  recLead: 'Används för varje ny inspelning.',
  qualiteVideo: 'Videokvalitet',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: skärmens upplösning, upp till 1440p. 4K ger större filer.',
  compteARebours: 'Nedräkning',
  compteAReboursAide: 'Tre sekunder före start',
  inverserCamera: 'Spegelvänd kameran',
  inverserCameraAide: 'Spegeleffekt på bubblan',
  sonOrdinateur: 'Datorljud',
  sonOrdinateurAide: 'Spelas in tillsammans med mikrofonen (videor, musik, notiser)',
  surlignerClics: 'Framhäv klick',
  surlignerClicsAideMac:
    'I läget Skärm eller Område. macOS ber om behörigheten ”Övervakning av inmatning”.',
  surlignerClicsAide: 'I läget Skärm eller Område: en röd cirkel vid varje klick',
  zoomClics: 'Zooma på klick',
  zoomClicsAide: 'I läget Skärm eller Område: zoomningar föreslås vid redigering',
  masquerIcones: 'Dölj skrivbordssymboler',
  masquerIconesAide: 'Under inspelningen; de kommer tillbaka när du stoppar',
  raccourcisTitre: 'Kortkommandon',
  raccourciDemarrer: 'Starta / stoppa',
  raccourciRepere: 'Lägg till markör (under inspelning)',
  raccourciCapture: 'Skärmbild',
  raccourciRechercher: 'Sök',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Undertexter',
  sousTitresLead: 'Transkribering på den här datorn, utan att skicka ljudet.',
  genererAuto: 'Skapa automatiskt',
  genererAutoAide: 'Direkt efter inspelningen, när modellen är installerad',
  langueParlee: 'Talat språk',
  detecter: 'Identifiera',
  langueFr: 'Franska',
  langueEn: 'Engelska',
  langueEs: 'Spanska',
  langueDe: 'Tyska',
  langueIt: 'Italienska',
  languePt: 'Portugisiska',
  langueNl: 'Nederländska',
  langueAr: 'Arabiska',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transkriberingsmodellen har raderats',
  modeleTitre: 'Transkriberingsmodell',
  modeleLead: 'Whisper, hämtas en gång och används sedan offline.',
  modeleTelechargement: 'Hämtar: {received} av {total}',
  modeleProgression: 'Hämtning av modellen',
  annulerTelechargement: 'Avbryt hämtning',
  modeleInstalle: 'Installerad · {size}',
  supprimerModele: 'Radera modellen…',
  modeleNonInstalle: 'Inte installerad · {size} att hämta',
  telechargerModele: 'Hämta modellen',
  supprimerModeleTitre: 'Radera transkriberingsmodellen?',
  supprimerModeleTexte:
    'Undertexter som redan har skapats behålls. Du måste hämta modellen ({size}) igen för att transkribera nya videor.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Lagring',
  stockageLead: 'Dina videor stannar på den här datorn.',
  stockageUtilise: {
    one: '{size} används · {count} video',
    other: '{size} används · {count} videor',
  },
  ouvrirDossier: 'Öppna mapp',
  conservationTitre: 'Lagringstid',
  conservationLead:
    'Arkiverade videor flyttas till papperskorgen efter den här tiden och raderas 30 dagar senare.',
  conservationLabel: 'Lagringstid för arkiverade videor',
  conservation6Mois: '6 månader',
  conservation1An: '1 år',
  conservation2Ans: '2 år',
  conservationJamais: 'Aldrig',

  // screens/reglages/Reglages.tsx — About
  version: 'Version {version}',
  licenceTexte: 'Fri och kostnadsfri app, utgiven av Sargo Digital under licensen Apache 2.0.',
  redemarrerInstaller: 'Starta om och installera',
  ouvrirPageProjet: 'Öppna projektsidan',
  rechercherMaj: 'Sök efter uppdateringar',
  licencesTitre: 'Licenser och källkod',
  licencesLead:
    'Sargo Clip bygger på fri programvara, bland annat Electron, FFmpeg (GPL-licens) och ONNX Runtime. Källkoden för appen och för FFmpeg finns tillgänglig.',
  voirLicences: 'Visa licenser',
  codeSource: 'Källkod',
  confidentialiteTitre: 'Integritet',
  confidentialiteLead:
    'Inget konto, ingen användningsstatistik. Dina videor, transkriptioner och inställningar stannar på den här datorn. Internet används bara för att hämta transkriberingsmodellen (om du godkänner det) och för att söka efter uppdateringar (kan stängas av).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Ingen sökning efter uppdateringar sedan start.',
  majEtatRecherche: 'Söker efter en ny version…',
  majEtatAJour: 'Du har den senaste versionen.',
  majEtatDisponible: 'Version {version} är tillgänglig, hämtar…',
  majEtatTelechargement: 'Hämtar version {version}: {percent} %',
  majEtatPrete: 'Version {version} är klar. Starta om för att installera den.',
  majEtatNonPrisEnCharge:
    'Automatiska uppdateringar finns i den installerade appen. Nya versioner kan hämtas från projektsidan.',
} satisfies Catalog['reglages']
