import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Indstillinger',
  ongletGeneral: 'Generelt',
  ongletEnregistrement: 'Optagelse',
  ongletSousTitres: 'Undertekster',
  ongletDonnees: 'Data',
  ongletAPropos: 'Om',
  enregistrer: 'Gem',
  annuler: 'Annuller',
  supprimer: 'Slet',
  modificationsEnregistrees: 'Ændringerne er gemt',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Sprog',
  langueOrdinateur: 'Computerens sprog',
  langueRedemarrage: 'Det nye sprog bruges, når Sargo Clip genstartes.',
  redemarrerMaintenant: 'Genstart nu',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Delingsmappe',
  partageLead:
    'Synkroniseret mappe (OneDrive, Google Drive, Dropbox, iCloud…), som »Send til min delingsmappe« kopierer dine videoer til.',
  aucunDossier: 'Ingen mappe valgt.',
  changerDossier: 'Skift mappe…',
  choisirDossier: 'Vælg en mappe…',
  retirer: 'Fjern',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Opdateringer',
  majLead: 'Nye versioner udgives på projektets GitHub-side.',
  majAuDemarrage: 'Søg ved opstart',
  majAuDemarrageAide: 'Kun nummeret på den nyeste version hentes; der sendes ingen data.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Optagelse',
  recLead: 'Gælder for hver ny optagelse.',
  qualiteVideo: 'Videokvalitet',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: skærmens opløsning, op til 1440p. 4K giver større filer.',
  compteARebours: 'Nedtælling',
  compteAReboursAide: 'Tre sekunder før start',
  inverserCamera: 'Spejlvend kameraet',
  inverserCameraAide: 'Spejleffekt på boblen',
  sonOrdinateur: 'Computerlyd',
  sonOrdinateurAide: 'Optages sammen med mikrofonen (videoer, musik, notifikationer)',
  surlignerClics: 'Fremhæv klik',
  surlignerClicsAideMac:
    'I tilstanden Skærm eller Område. macOS beder om tilladelsen »Inputovervågning«.',
  surlignerClicsAide: 'I tilstanden Skærm eller Område: en rød cirkel ved hvert klik',
  zoomClics: 'Zoom på klik',
  zoomClicsAide: 'I tilstanden Skærm eller Område: zoomninger foreslås ved redigering',
  masquerIcones: 'Skjul skrivebordssymboler',
  masquerIconesAide: 'Under optagelsen; de kommer tilbage, når du stopper',
  raccourcisTitre: 'Tastaturgenveje',
  raccourciDemarrer: 'Start / stop',
  raccourciRepere: 'Tilføj markør (under optagelse)',
  raccourciCapture: 'Skærmbillede',
  raccourciRechercher: 'Søg',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Undertekster',
  sousTitresLead: 'Transskription på denne computer uden at sende lyden.',
  genererAuto: 'Opret automatisk',
  genererAutoAide: 'Lige efter optagelsen, når modellen er installeret',
  langueParlee: 'Talt sprog',
  detecter: 'Genkend',
  langueFr: 'Fransk',
  langueEn: 'Engelsk',
  langueEs: 'Spansk',
  langueDe: 'Tysk',
  langueIt: 'Italiensk',
  languePt: 'Portugisisk',
  langueNl: 'Nederlandsk',
  langueAr: 'Arabisk',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transskriptionsmodellen er slettet',
  modeleTitre: 'Transskriptionsmodel',
  modeleLead: 'Whisper, hentes én gang og bruges derefter offline.',
  modeleTelechargement: 'Henter: {received} af {total}',
  modeleProgression: 'Download af modellen',
  annulerTelechargement: 'Annuller download',
  modeleInstalle: 'Installeret · {size}',
  supprimerModele: 'Slet modellen…',
  modeleNonInstalle: 'Ikke installeret · {size} skal hentes',
  telechargerModele: 'Hent modellen',
  supprimerModeleTitre: 'Slet transskriptionsmodellen?',
  supprimerModeleTexte:
    'Undertekster, der allerede er oprettet, bevares. Du skal hente modellen ({size}) igen for at transskribere nye videoer.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Lagerplads',
  stockageLead: 'Dine videoer bliver på denne computer.',
  stockageUtilise: {
    one: '{size} brugt · {count} video',
    other: '{size} brugt · {count} videoer',
  },
  ouvrirDossier: 'Åbn mappe',
  conservationTitre: 'Opbevaring',
  conservationLead:
    'Arkiverede videoer flyttes til papirkurven efter denne periode og slettes 30 dage senere.',
  conservationLabel: 'Opbevaring af arkiverede videoer',
  conservation6Mois: '6 måneder',
  conservation1An: '1 år',
  conservation2Ans: '2 år',
  conservationJamais: 'Aldrig',

  // screens/reglages/Reglages.tsx — About
  version: 'Version {version}',
  licenceTexte: 'Fri og gratis app, udgivet af Sargo Digital under Apache 2.0-licensen.',
  redemarrerInstaller: 'Genstart og installér',
  ouvrirPageProjet: 'Åbn projektsiden',
  rechercherMaj: 'Søg efter opdateringer',
  licencesTitre: 'Licenser og kildekode',
  licencesLead:
    'Sargo Clip bygger på fri software, bl.a. Electron, FFmpeg (GPL-licens) og ONNX Runtime. Kildekoden til appen og til FFmpeg er tilgængelig.',
  voirLicences: 'Se licenser',
  codeSource: 'Kildekode',
  confidentialiteTitre: 'Privatliv',
  confidentialiteLead:
    'Ingen konto, ingen brugsstatistik. Dine videoer, transskriptioner og indstillinger bliver på denne computer. Internettet bruges kun til at hente transskriptionsmodellen (hvis du accepterer det) og til at søge efter opdateringer (kan slås fra).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Der er ikke søgt efter opdateringer siden opstart.',
  majEtatRecherche: 'Søger efter en ny version…',
  majEtatAJour: 'Du har den nyeste version.',
  majEtatDisponible: 'Version {version} er tilgængelig, henter…',
  majEtatTelechargement: 'Henter version {version}: {percent} %',
  majEtatPrete: 'Version {version} er klar. Genstart for at installere den.',
  majEtatNonPrisEnCharge:
    'Automatiske opdateringer er tilgængelige i den installerede app. Nye versioner kan hentes fra projektsiden.',
} satisfies Catalog['reglages']
