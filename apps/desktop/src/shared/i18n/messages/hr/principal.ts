import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip — snimanje u tijeku',
  menuNouvelEnregistrement: 'Nova snimka',
  menuCapture: 'Snimka zaslona',
  menuBibliotheque: 'Biblioteka',
  menuQuitter: 'Zatvori Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Snimanje zaslona nije moguće.',
  fenetreSansNom: 'Prozor',
  choisirZone: 'Odaberite područje za snimanje.',
  aucunEcran: 'Nema zaslona za snimanje.',
  choisirFenetre: 'Odaberite prozor za snimanje.',
  expediteurInconnu: 'Nepoznat pošiljatelj.',
  operationInconnue: 'Nepoznata operacija.',
  erreurInterne: 'Došlo je do pogreške. Pokušajte ponovno za trenutak.',
  formatInconnu: 'Nepoznat format.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Odaberite sliku pozadine',
  filtreImages: 'Slike',
  telechargerCapture: 'Preuzmi snimku zaslona',
  nomCaptureDefaut: 'Snimka zaslona',
  filtreImagePng: 'Slika PNG',
  importerVideo: 'Uvezi videozapis',
  filtreVideos: 'Videozapisi',
  exporterVideo: 'Izvezi videozapis',
  exporterGif: 'Izvezi (animirana slika)',
  exporterAudio: 'Izvezi (zvuk)',
  filtreVideo: 'Videozapis',
  filtreImageAnimee: 'Animirana slika',
  filtreAudio: 'Zvuk',
  choisirDossierPartage: 'Odaberite mapu za dijeljenje',
  choisirDossierPartageMessage:
    'Odaberite sinkroniziranu mapu (OneDrive, Google Drive, Dropbox, iCloud…).',
  nomSousTitresDefaut: 'Titlovi',
  exporterSousTitres: 'Izvezi titlove',
  filtreSousTitres: 'Titlovi SubRip',

  // main/sources.ts
  ecranIntegre: 'Ugrađeni zaslon',
  ecranNumero: 'Zaslon {n}',
  sourcePleinEcran: 'Cijeli zaslon · {name}',
  sourceFenetre: 'Prozor · {name}',

  // main/library.ts
  videoIntrouvable: 'Videozapis nije pronađen.',
  dossierIntrouvable: 'Mapa nije pronađena.',
  titreVide: 'Naslov ne može biti prazan.',
  chapitresInvalides: 'Nevaljana poglavlja.',
  tagsInvalides: 'Nevaljane oznake.',
  placerDansCorbeille: 'Najprije premjestite videozapis u smeće.',
  copieDe: '{title} – kopija',
  nomDossierVide: 'Unesite naziv mape.',
  nomDossierTropLong: 'Naziv je predugačak (najviše {max} znakova).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Ova snimka zaslona više ne postoji.',
  identifiantInvalide: 'Nevaljan identifikator.',
  texteInvalide: 'Nevaljan tekst.',

  // main/updates.ts
  majServeurInjoignable: 'Nije moguće pristupiti poslužitelju za ažuriranja. Provjerite vezu.',
  majEchec: 'Traženje ažuriranja nije uspjelo.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkripcija otkazana.',
  modeleOccupe: 'Pričekajte da trenutačna transkripcija završi prije brisanja modela.',
  modeleAbsent: 'Najprije preuzmite model za transkripciju.',
  transcriptionEchouee: 'Transkripcija nije uspjela.',
  telechargementModeleImpossible:
    'Preuzimanje nije moguće. Provjerite internetsku vezu i pokušajte ponovno.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Preuzimanje nije moguće (pogreška {status}).',
  modeleReponseVide: 'Preuzimanje nije moguće (prazan odgovor).',
  modeleFichierInattendu: 'Neočekivana datoteka modela.',
  modeleInterrompu: 'Preuzimanje prekinuto. Pokušajte ponovno.',
  modeleAltere: 'Datoteka modela {file} je oštećena. Pokušajte ponovno.',

  // main/whisper/engine.ts
  moteurArrete: 'Modul za transkripciju se zaustavio.',
  transcriptionEchoueeDetail: 'Transkripcija nije uspjela: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg nije dostupan za ovu platformu.',
  ffmpegEchec: 'ffmpeg nije uspio (kôd {code}): {detail}',
  miniatureImpossible: 'Izrada minijature nije moguća: {detail}',
  pasDeSon: 'Ovaj videozapis nema zvuk.',
  extractionSonImpossible: 'Izdvajanje zvuka nije moguće: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Dimenzije videozapisa nije moguće pročitati.',
  pasDeSousTitres: 'Ovaj videozapis još nema titlove.',
  policeIntrouvable: 'Font titlova nije pronađen.',
  sousTitresInvalides: 'Nevaljani titlovi.',

  // main/montage.ts
  montageInvalide: 'Nevaljana montaža.',
  garderUnClip: 'Zadržite barem jedan isječak.',
  tropDeClips: 'Previše isječaka.',
  clipInvalide: 'Nevaljan isječak.',
  choisirAutreVideo: 'Odaberite drugi videozapis.',
  montageEnCours: 'Montaža je već u tijeku.',
  montageVide: 'Montaža je prazna.',
  clipIntrouvable: 'Isječak montaže nije pronađen.',
  montageEchec: 'Montaža nije uspjela: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Pretvaranje videozapisa nije uspjelo.',
  conversionEchoueeDetail: 'Pretvaranje videozapisa nije uspjelo. {detail}',
  enregistrementInacheve: 'Snimanje nije ispravno završeno.',
} satisfies Catalog['principal']
