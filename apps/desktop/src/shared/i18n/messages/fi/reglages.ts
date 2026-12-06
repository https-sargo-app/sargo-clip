import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Asetukset',
  ongletGeneral: 'Yleiset',
  ongletEnregistrement: 'Nauhoitus',
  ongletSousTitres: 'Tekstitys',
  ongletDonnees: 'Tiedot',
  ongletAPropos: 'Tietoja',
  enregistrer: 'Tallenna',
  annuler: 'Peruuta',
  supprimer: 'Poista',
  modificationsEnregistrees: 'Muutokset tallennettu',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Kieli',
  langueOrdinateur: 'Tietokoneen kieli',
  langueRedemarrage: 'Uusi kieli otetaan käyttöön, kun Sargo Clip käynnistetään uudelleen.',
  redemarrerMaintenant: 'Käynnistä uudelleen nyt',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Jakokansio',
  partageLead:
    'Synkronoitu kansio (OneDrive, Google Drive, Dropbox, iCloud…), johon ”Lähetä jakokansiooni” kopioi videosi.',
  aucunDossier: 'Kansiota ei ole valittu.',
  changerDossier: 'Vaihda kansio…',
  choisirDossier: 'Valitse kansio…',
  retirer: 'Poista',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Päivitykset',
  majLead: 'Uudet versiot julkaistaan projektin GitHub-sivulla.',
  majAuDemarrage: 'Tarkista käynnistettäessä',
  majAuDemarrageAide: 'Vain uusimman version numero haetaan, mitään tietoja ei lähetetä.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Nauhoitus',
  recLead: 'Asetukset koskevat jokaista uutta nauhoitusta.',
  qualiteVideo: 'Videon laatu',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: näytön tarkkuus, enintään 1440p. 4K tuottaa suurempia tiedostoja.',
  compteARebours: 'Lähtölaskenta',
  compteAReboursAide: 'Kolme sekuntia ennen alkua',
  inverserCamera: 'Peilaa kamera',
  inverserCameraAide: 'Peilikuva kuplassa',
  sonOrdinateur: 'Tietokoneen ääni',
  sonOrdinateurAide: 'Nauhoitetaan mikrofonin kanssa (videot, musiikki, ilmoitukset)',
  surlignerClics: 'Korosta napsautukset',
  surlignerClicsAideMac: 'Näyttö- tai Alue-tilassa. macOS pyytää ”Syötteen valvonta” -luvan.',
  surlignerClicsAide: 'Näyttö- tai Alue-tilassa: punainen ympyrä jokaisen napsautuksen kohdalla',
  zoomClics: 'Zoomaa napsautuksiin',
  zoomClicsAide: 'Näyttö- tai Alue-tilassa: zoomauksia ehdotetaan muokattaessa',
  masquerIcones: 'Piilota työpöydän kuvakkeet',
  masquerIconesAide: 'Nauhoituksen ajaksi, ne palaavat, kun lopetat',
  raccourcisTitre: 'Pikanäppäimet',
  raccourciDemarrer: 'Aloita / lopeta',
  raccourciRepere: 'Lisää merkki (nauhoituksen aikana)',
  raccourciCapture: 'Kuvakaappaus',
  raccourciRechercher: 'Hae',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Tekstitys',
  sousTitresLead: 'Litterointi tällä tietokoneella, ääntä lähettämättä.',
  genererAuto: 'Luo automaattisesti',
  genererAutoAide: 'Heti nauhoituksen päätyttyä, kun malli on asennettu',
  langueParlee: 'Puhuttu kieli',
  detecter: 'Tunnista',
  langueFr: 'Ranska',
  langueEn: 'Englanti',
  langueEs: 'Espanja',
  langueDe: 'Saksa',
  langueIt: 'Italia',
  languePt: 'Portugali',
  langueNl: 'Hollanti',
  langueAr: 'Arabia',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Litterointimalli poistettu',
  modeleTitre: 'Litterointimalli',
  modeleLead: 'Whisper ladataan vain kerran, minkä jälkeen se toimii ilman verkkoyhteyttä.',
  modeleTelechargement: 'Ladataan: {received} / {total}',
  modeleProgression: 'Mallin lataus',
  annulerTelechargement: 'Peruuta lataus',
  modeleInstalle: 'Asennettu · {size}',
  supprimerModele: 'Poista malli…',
  modeleNonInstalle: 'Ei asennettu · ladattava koko {size}',
  telechargerModele: 'Lataa malli',
  supprimerModeleTitre: 'Poistetaanko litterointimalli?',
  supprimerModeleTexte:
    'Jo luotu tekstitys säilyy. Uusien videoiden litterointia varten malli ({size}) on ladattava uudelleen.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Tallennustila',
  stockageLead: 'Videosi pysyvät tällä tietokoneella.',
  stockageUtilise: {
    one: '{size} käytetty · {count} video',
    other: '{size} käytetty · {count} videota',
  },
  ouvrirDossier: 'Avaa kansio',
  conservationTitre: 'Säilytys',
  conservationLead:
    'Arkistoidut videot siirtyvät roskakoriin tämän ajan jälkeen ja poistetaan 30 päivää myöhemmin.',
  conservationLabel: 'Arkistoitujen videoiden säilytys',
  conservation6Mois: '6 kuukautta',
  conservation1An: '1 vuosi',
  conservation2Ans: '2 vuotta',
  conservationJamais: 'Ei koskaan',

  // screens/reglages/Reglages.tsx — About
  version: 'Versio {version}',
  licenceTexte:
    'Vapaa ja ilmainen sovellus, jonka Sargo Digital julkaisee Apache 2.0 -lisenssillä.',
  redemarrerInstaller: 'Käynnistä uudelleen ja asenna',
  ouvrirPageProjet: 'Avaa projektin sivu',
  rechercherMaj: 'Tarkista päivitykset',
  licencesTitre: 'Lisenssit ja lähdekoodi',
  licencesLead:
    'Sargo Clip perustuu vapaisiin ohjelmistoihin, kuten Electron, FFmpeg (GPL-lisenssi) ja ONNX Runtime. Sekä sovelluksen että FFmpeg-ohjelman lähdekoodi on saatavilla.',
  voirLicences: 'Näytä lisenssit',
  codeSource: 'Lähdekoodi',
  confidentialiteTitre: 'Tietosuoja',
  confidentialiteLead:
    'Ei tiliä, ei käyttötilastoja. Videosi, litterointisi ja asetuksesi pysyvät tällä tietokoneella. Internetiä käytetään vain litterointimallin lataamiseen (jos hyväksyt sen) ja päivitysten tarkistamiseen (voidaan poistaa käytöstä).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Päivityksiä ei ole tarkistettu käynnistyksen jälkeen.',
  majEtatRecherche: 'Etsitään uutta versiota…',
  majEtatAJour: 'Käytössäsi on uusin versio.',
  majEtatDisponible: 'Versio {version} saatavilla, ladataan…',
  majEtatTelechargement: 'Ladataan versiota {version}: {percent} %',
  majEtatPrete: 'Versio {version} on valmis. Asenna se käynnistämällä uudelleen.',
  majEtatNonPrisEnCharge:
    'Automaattiset päivitykset ovat käytettävissä asennetussa sovelluksessa. Uudet versiot voi ladata projektin sivulta.',
} satisfies Catalog['reglages']
