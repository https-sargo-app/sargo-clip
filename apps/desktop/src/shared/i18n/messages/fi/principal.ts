import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – nauhoitus käynnissä',
  menuNouvelEnregistrement: 'Uusi nauhoitus',
  menuCapture: 'Kuvakaappaus',
  menuBibliotheque: 'Kirjasto',
  menuQuitter: 'Lopeta Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Näyttöä ei voitu kaapata.',
  fenetreSansNom: 'Ikkuna',
  choisirZone: 'Valitse nauhoitettava alue.',
  aucunEcran: 'Ei nauhoitettavaa näyttöä.',
  choisirFenetre: 'Valitse nauhoitettava ikkuna.',
  expediteurInconnu: 'Tuntematon lähettäjä.',
  operationInconnue: 'Tuntematon toiminto.',
  erreurInterne: 'Tapahtui virhe. Yritä hetken kuluttua uudelleen.',
  formatInconnu: 'Tuntematon muoto.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Valitse taustakuva',
  filtreImages: 'Kuvat',
  telechargerCapture: 'Lataa kuvakaappaus',
  nomCaptureDefaut: 'Kuvakaappaus',
  filtreImagePng: 'PNG-kuva',
  importerVideo: 'Tuo video',
  filtreVideos: 'Videot',
  exporterVideo: 'Vie video',
  exporterGif: 'Vie (animoitu kuva)',
  exporterAudio: 'Vie (ääni)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animoitu kuva',
  filtreAudio: 'Ääni',
  choisirDossierPartage: 'Valitse jakokansio',
  choisirDossierPartageMessage:
    'Valitse synkronoitu kansio (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Tekstitys',
  exporterSousTitres: 'Vie tekstitys',
  filtreSousTitres: 'SubRip-tekstitys',

  // main/sources.ts
  ecranIntegre: 'Sisäinen näyttö',
  ecranNumero: 'Näyttö {n}',
  sourcePleinEcran: 'Koko näyttö · {name}',
  sourceFenetre: 'Ikkuna · {name}',

  // main/library.ts
  videoIntrouvable: 'Videota ei löydy.',
  dossierIntrouvable: 'Kansiota ei löydy.',
  titreVide: 'Otsikko ei voi olla tyhjä.',
  chapitresInvalides: 'Virheelliset luvut.',
  tagsInvalides: 'Virheelliset tunnisteet.',
  placerDansCorbeille: 'Siirrä video ensin roskakoriin.',
  copieDe: '{title} (kopio)',
  nomDossierVide: 'Anna kansiolle nimi.',
  nomDossierTropLong: 'Liian pitkä nimi (enintään {max} merkkiä).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Tätä kuvakaappausta ei enää ole.',
  identifiantInvalide: 'Virheellinen tunnus.',
  texteInvalide: 'Virheellinen teksti.',

  // main/updates.ts
  majServeurInjoignable: 'Päivityspalvelimeen ei saada yhteyttä. Tarkista verkkoyhteys.',
  majEchec: 'Päivitysten haku epäonnistui.',

  // main/transcription.ts
  transcriptionAnnulee: 'Litterointi peruttu.',
  modeleOccupe: 'Odota, että käynnissä oleva litterointi päättyy, ennen kuin poistat mallin.',
  modeleAbsent: 'Lataa ensin litterointimalli.',
  transcriptionEchouee: 'Litterointi epäonnistui.',
  telechargementModeleImpossible: 'Lataus epäonnistui. Tarkista internetyhteys ja yritä uudelleen.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Lataus epäonnistui (virhe {status}).',
  modeleReponseVide: 'Lataus epäonnistui (tyhjä vastaus).',
  modeleFichierInattendu: 'Odottamaton mallitiedosto.',
  modeleInterrompu: 'Lataus keskeytyi. Yritä uudelleen.',
  modeleAltere: 'Mallin tiedosto {file} on vioittunut. Yritä uudelleen.',

  // main/whisper/engine.ts
  moteurArrete: 'Litterointimoottori pysähtyi.',
  transcriptionEchoueeDetail: 'Litterointi epäonnistui: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg ei ole saatavilla tälle alustalle.',
  ffmpegEchec: 'ffmpeg epäonnistui (koodi {code}): {detail}',
  miniatureImpossible: 'Pikkukuvaa ei voitu luoda: {detail}',
  pasDeSon: 'Tässä videossa ei ole ääntä.',
  extractionSonImpossible: 'Ääntä ei voitu erottaa: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Videon mittoja ei voitu lukea.',
  pasDeSousTitres: 'Tällä videolla ei ole vielä tekstitystä.',
  policeIntrouvable: 'Tekstityksen fonttia ei löydy.',
  sousTitresInvalides: 'Virheellinen tekstitys.',

  // main/montage.ts
  montageInvalide: 'Virheellinen muokkaus.',
  garderUnClip: 'Säilytä vähintään yksi leike.',
  tropDeClips: 'Liikaa leikkeitä.',
  clipInvalide: 'Virheellinen leike.',
  choisirAutreVideo: 'Valitse toinen video.',
  montageEnCours: 'Muokkaus on jo käynnissä.',
  montageVide: 'Muokkaus on tyhjä.',
  clipIntrouvable: 'Muokkauksen leikettä ei löydy.',
  montageEchec: 'Muokkaus epäonnistui: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Videon muunnos epäonnistui.',
  conversionEchoueeDetail: 'Videon muunnos epäonnistui. {detail}',
  enregistrementInacheve: 'Nauhoitus ei päättynyt oikein.',
} satisfies Catalog['principal']
