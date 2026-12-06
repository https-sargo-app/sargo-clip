import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Instellingen',
  ongletGeneral: 'Algemeen',
  ongletEnregistrement: 'Opname',
  ongletSousTitres: 'Ondertitels',
  ongletDonnees: 'Gegevens',
  ongletAPropos: 'Over',
  enregistrer: 'Opslaan',
  annuler: 'Annuleren',
  supprimer: 'Verwijderen',
  modificationsEnregistrees: 'Wijzigingen opgeslagen',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Taal',
  langueOrdinateur: 'Taal van de computer',
  langueRedemarrage: 'De nieuwe taal wordt toegepast wanneer Sargo Clip opnieuw start.',
  redemarrerMaintenant: 'Nu opnieuw starten',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Deelmap',
  partageLead:
    'Gesynchroniseerde map (OneDrive, Google Drive, Dropbox, iCloud…) waarnaar “Naar mijn deelmap sturen” je video’s kopieert.',
  aucunDossier: 'Geen map gekozen.',
  changerDossier: 'Andere map…',
  choisirDossier: 'Kies een map…',
  retirer: 'Verwijderen',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Updates',
  majLead: 'Nieuwe versies worden gepubliceerd op de GitHub-pagina van het project.',
  majAuDemarrage: 'Zoeken bij opstarten',
  majAuDemarrageAide:
    'Alleen het nummer van de nieuwste versie wordt opgevraagd; er worden geen gegevens verstuurd.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Opname',
  recLead: 'Toegepast op elke nieuwe opname.',
  qualiteVideo: 'Videokwaliteit',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: resolutie van het scherm, tot 1440p. 4K geeft grotere bestanden.',
  compteARebours: 'Aftellen',
  compteAReboursAide: 'Drie seconden voor de start',
  inverserCamera: 'Camera spiegelen',
  inverserCameraAide: 'Spiegeleffect op de bubbel',
  sonOrdinateur: 'Computergeluid',
  sonOrdinateurAide: 'Opgenomen samen met de microfoon (video’s, muziek, meldingen)',
  surlignerClics: 'Klikken accentueren',
  surlignerClicsAideMac:
    'In de modus Scherm of Gebied. macOS vraagt om de toestemming “Invoerbewaking”.',
  surlignerClicsAide: 'In de modus Scherm of Gebied: een rode cirkel bij elke klik',
  zoomClics: 'Zoomen op klikken',
  zoomClicsAide: 'In de modus Scherm of Gebied: zooms worden voorgesteld bij het bewerken',
  masquerIcones: 'Bureaubladsymbolen verbergen',
  masquerIconesAide: 'Tijdens de opname; ze komen terug als je stopt',
  raccourcisTitre: 'Sneltoetsen',
  raccourciDemarrer: 'Starten / stoppen',
  raccourciRepere: 'Markering toevoegen (tijdens de opname)',
  raccourciCapture: 'Schermafbeelding',
  raccourciRechercher: 'Zoeken',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Ondertitels',
  sousTitresLead: 'Transcriptie op deze computer, zonder de audio te versturen.',
  genererAuto: 'Automatisch maken',
  genererAutoAide: 'Direct na de opname, zodra het model is geïnstalleerd',
  langueParlee: 'Gesproken taal',
  detecter: 'Herkennen',
  langueFr: 'Frans',
  langueEn: 'Engels',
  langueEs: 'Spaans',
  langueDe: 'Duits',
  langueIt: 'Italiaans',
  languePt: 'Portugees',
  langueNl: 'Nederlands',
  langueAr: 'Arabisch',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transcriptiemodel verwijderd',
  modeleTitre: 'Transcriptiemodel',
  modeleLead: 'Whisper, één keer gedownload en daarna offline gebruikt.',
  modeleTelechargement: 'Downloaden: {received} van {total}',
  modeleProgression: 'Model downloaden',
  annulerTelechargement: 'Download annuleren',
  modeleInstalle: 'Geïnstalleerd · {size}',
  supprimerModele: 'Model verwijderen…',
  modeleNonInstalle: 'Niet geïnstalleerd · {size} te downloaden',
  telechargerModele: 'Model downloaden',
  supprimerModeleTitre: 'Transcriptiemodel verwijderen?',
  supprimerModeleTexte:
    'Bestaande ondertitels blijven bewaard. Je moet het model ({size}) opnieuw downloaden om nieuwe video’s te transcriberen.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Opslag',
  stockageLead: 'Je video’s blijven op deze computer.',
  stockageUtilise: {
    one: '{size} gebruikt · {count} video',
    other: '{size} gebruikt · {count} video’s',
  },
  ouvrirDossier: 'Map openen',
  conservationTitre: 'Bewaartermijn',
  conservationLead:
    'Gearchiveerde video’s gaan na deze termijn naar de prullenmand en worden 30 dagen later gewist.',
  conservationLabel: 'Bewaartermijn van gearchiveerde video’s',
  conservation6Mois: '6 maanden',
  conservation1An: '1 jaar',
  conservation2Ans: '2 jaar',
  conservationJamais: 'Nooit',

  // screens/reglages/Reglages.tsx — About
  version: 'Versie {version}',
  licenceTexte: 'Vrije en gratis app, uitgegeven door Sargo Digital onder de Apache 2.0-licentie.',
  redemarrerInstaller: 'Opnieuw starten en installeren',
  ouvrirPageProjet: 'Projectpagina openen',
  rechercherMaj: 'Zoeken naar updates',
  licencesTitre: 'Licenties en broncode',
  licencesLead:
    'Sargo Clip is gebouwd op vrije software, waaronder Electron, FFmpeg (GPL-licentie) en ONNX Runtime. De broncode van de app en die van FFmpeg zijn beschikbaar.',
  voirLicences: 'Licenties bekijken',
  codeSource: 'Broncode',
  confidentialiteTitre: 'Privacy',
  confidentialiteLead:
    'Geen account, geen gebruiksstatistieken. Je video’s, transcripties en instellingen blijven op deze computer. Internet wordt alleen gebruikt om het transcriptiemodel te downloaden (als je dat wilt) en om naar updates te zoeken (kan worden uitgeschakeld).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Sinds het opstarten niet naar updates gezocht.',
  majEtatRecherche: 'Zoeken naar een nieuwe versie…',
  majEtatAJour: 'Je hebt de nieuwste versie.',
  majEtatDisponible: 'Versie {version} beschikbaar, downloaden…',
  majEtatTelechargement: 'Versie {version} downloaden: {percent}%',
  majEtatPrete: 'Versie {version} is klaar. Start opnieuw om te installeren.',
  majEtatNonPrisEnCharge:
    'Automatische updates zijn beschikbaar in de geïnstalleerde app. Nieuwe versies zijn te downloaden via de projectpagina.',
} satisfies Catalog['reglages']
