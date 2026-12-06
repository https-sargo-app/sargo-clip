import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Innstillinger',
  ongletGeneral: 'Generelt',
  ongletEnregistrement: 'Opptak',
  ongletSousTitres: 'Undertekster',
  ongletDonnees: 'Data',
  ongletAPropos: 'Om',
  enregistrer: 'Lagre',
  annuler: 'Avbryt',
  supprimer: 'Slett',
  modificationsEnregistrees: 'Endringene er lagret',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Språk',
  langueOrdinateur: 'Datamaskinens språk',
  langueRedemarrage: 'Det nye språket tas i bruk når Sargo Clip startes på nytt.',
  redemarrerMaintenant: 'Start på nytt nå',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Delingsmappe',
  partageLead:
    'Synkronisert mappe (OneDrive, Google Drive, Dropbox, iCloud …) som «Send til delingsmappen min» kopierer videoene dine til.',
  aucunDossier: 'Ingen mappe valgt.',
  changerDossier: 'Bytt mappe …',
  choisirDossier: 'Velg en mappe …',
  retirer: 'Fjern',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Oppdateringer',
  majLead: 'Nye versjoner publiseres på prosjektets GitHub-side.',
  majAuDemarrage: 'Se etter ved oppstart',
  majAuDemarrageAide: 'Bare nummeret på den nyeste versjonen hentes, ingen data sendes.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Opptak',
  recLead: 'Innstillinger som brukes for hvert nye opptak.',
  qualiteVideo: 'Videokvalitet',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: skjermens oppløsning, opptil 1440p. 4K gir større filer.',
  compteARebours: 'Nedtelling',
  compteAReboursAide: 'Tre sekunder før start',
  inverserCamera: 'Speilvend kameraet',
  inverserCameraAide: 'Speileffekt på boblen',
  sonOrdinateur: 'Datamaskinlyd',
  sonOrdinateurAide: 'Tas opp sammen med mikrofonen (videoer, musikk, varsler)',
  surlignerClics: 'Uthev klikk',
  surlignerClicsAideMac:
    'I Skjerm- eller Område-modus. macOS ber om tillatelsen «Overvåking av inndata».',
  surlignerClicsAide: 'I Skjerm- eller Område-modus: en rød sirkel ved hvert klikk',
  zoomClics: 'Zoom inn på klikk',
  zoomClicsAide: 'I Skjerm- eller Område-modus: du får forslag til zoom under redigering',
  masquerIcones: 'Skjul skrivebordssymboler',
  masquerIconesAide: 'Under opptak, de kommer tilbake når du stopper',
  raccourcisTitre: 'Hurtigtaster',
  raccourciDemarrer: 'Start / stopp',
  raccourciRepere: 'Legg til markør (under opptak)',
  raccourciCapture: 'Skjermbilde',
  raccourciRechercher: 'Søk',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Undertekster',
  sousTitresLead: 'Transkribering på denne datamaskinen, uten å sende lyden.',
  genererAuto: 'Lag automatisk',
  genererAutoAide: 'Så snart opptaket er ferdig, når modellen er installert',
  langueParlee: 'Talespråk',
  detecter: 'Gjenkjenn',
  langueFr: 'Fransk',
  langueEn: 'Engelsk',
  langueEs: 'Spansk',
  langueDe: 'Tysk',
  langueIt: 'Italiensk',
  languePt: 'Portugisisk',
  langueNl: 'Nederlandsk',
  langueAr: 'Arabisk',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transkripsjonsmodellen er slettet',
  modeleTitre: 'Transkripsjonsmodell',
  modeleLead: 'Whisper, lastes ned én gang og brukes deretter uten nett.',
  modeleTelechargement: 'Laster ned: {received} av {total}',
  modeleProgression: 'Nedlasting av modellen',
  annulerTelechargement: 'Avbryt nedlastingen',
  modeleInstalle: 'Installert · {size}',
  supprimerModele: 'Slett modellen …',
  modeleNonInstalle: 'Ikke installert · {size} å laste ned',
  telechargerModele: 'Last ned modellen',
  supprimerModeleTitre: 'Vil du slette transkripsjonsmodellen?',
  supprimerModeleTexte:
    'Undertekster som allerede er laget, beholdes. Du må laste ned modellen på nytt ({size}) for å transkribere nye videoer.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Lagring',
  stockageLead: 'Videoene dine blir på denne datamaskinen.',
  stockageUtilise: { one: '{size} brukt · {count} video', other: '{size} brukt · {count} videoer' },
  ouvrirDossier: 'Åpne mappen',
  conservationTitre: 'Oppbevaring',
  conservationLead:
    'Arkiverte videoer flyttes til papirkurven etter denne perioden og slettes 30 dager senere.',
  conservationLabel: 'Oppbevaring av arkiverte videoer',
  conservation6Mois: '6 måneder',
  conservation1An: '1 år',
  conservation2Ans: '2 år',
  conservationJamais: 'Aldri',

  // screens/reglages/Reglages.tsx — About
  version: 'Versjon {version}',
  licenceTexte: 'Fri og gratis app, utgitt av Sargo Digital under Apache 2.0-lisensen.',
  redemarrerInstaller: 'Start på nytt og installer',
  ouvrirPageProjet: 'Åpne prosjektsiden',
  rechercherMaj: 'Se etter oppdateringer',
  licencesTitre: 'Lisenser og kildekode',
  licencesLead:
    'Sargo Clip bygger på fri programvare, blant annet Electron, FFmpeg (GPL-lisens) og ONNX Runtime. Kildekoden til appen og til FFmpeg er tilgjengelig.',
  voirLicences: 'Vis lisenser',
  codeSource: 'Kildekode',
  confidentialiteTitre: 'Personvern',
  confidentialiteLead:
    'Ingen konto, ingen bruksstatistikk. Videoene, transkripsjonene og innstillingene dine blir på denne datamaskinen. Internett brukes bare til å laste ned transkripsjonsmodellen (hvis du godtar det) og til å se etter oppdateringer (kan slås av).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Ikke sett etter oppdateringer siden oppstart.',
  majEtatRecherche: 'Ser etter en ny versjon …',
  majEtatAJour: 'Du har den nyeste versjonen.',
  majEtatDisponible: 'Versjon {version} er tilgjengelig, laster ned …',
  majEtatTelechargement: 'Laster ned versjon {version}: {percent} %',
  majEtatPrete: 'Versjon {version} er klar. Start på nytt for å installere den.',
  majEtatNonPrisEnCharge:
    'Automatiske oppdateringer er tilgjengelige i den installerte appen. Nye versjoner kan lastes ned fra prosjektsiden.',
} satisfies Catalog['reglages']
