import type { Catalog } from '../../types'

export default {
  // main/index.ts — tray icon
  infoBulleEnregistrement: 'Sargo Clip – opptak pågår',
  menuNouvelEnregistrement: 'Nytt opptak',
  menuCapture: 'Skjermbilde',
  menuBibliotheque: 'Bibliotek',
  menuQuitter: 'Avslutt Sargo Clip',

  // main/index.ts — capture and recording errors
  captureEcranImpossible: 'Kunne ikke ta bilde av skjermen.',
  fenetreSansNom: 'Vindu',
  choisirZone: 'Velg området som skal tas opp.',
  aucunEcran: 'Ingen skjerm å ta opp.',
  choisirFenetre: 'Velg vinduet som skal tas opp.',
  expediteurInconnu: 'Ukjent avsender.',
  operationInconnue: 'Ukjent operasjon.',
  erreurInterne: 'Noe gikk galt. Prøv igjen om litt.',
  formatInconnu: 'Ukjent format.',

  // main/index.ts — file dialogs
  choisirImageFond: 'Velg et bakgrunnsbilde',
  filtreImages: 'Bilder',
  telechargerCapture: 'Last ned skjermbildet',
  nomCaptureDefaut: 'Skjermbilde',
  filtreImagePng: 'PNG-bilde',
  importerVideo: 'Importer en video',
  filtreVideos: 'Videoer',
  exporterVideo: 'Eksporter videoen',
  exporterGif: 'Eksporter (animert bilde)',
  exporterAudio: 'Eksporter (lyd)',
  filtreVideo: 'Video',
  filtreImageAnimee: 'Animert bilde',
  filtreAudio: 'Lyd',
  choisirDossierPartage: 'Velg en delingsmappe',
  choisirDossierPartageMessage:
    'Velg en synkronisert mappe (OneDrive, Google Drive, Dropbox, iCloud …).',
  nomSousTitresDefaut: 'Undertekster',
  exporterSousTitres: 'Eksporter undertekstene',
  filtreSousTitres: 'SubRip-undertekster',

  // main/sources.ts
  ecranIntegre: 'Innebygd skjerm',
  ecranNumero: 'Skjerm {n}',
  sourcePleinEcran: 'Fullskjerm · {name}',
  sourceFenetre: 'Vindu · {name}',

  // main/library.ts
  videoIntrouvable: 'Fant ikke videoen.',
  dossierIntrouvable: 'Fant ikke mappen.',
  titreVide: 'Tittelen kan ikke være tom.',
  chapitresInvalides: 'Ugyldige kapitler.',
  tagsInvalides: 'Ugyldige tagger.',
  placerDansCorbeille: 'Flytt videoen til papirkurven først.',
  copieDe: 'Kopi av {title}',
  nomDossierVide: 'Gi mappen et navn.',
  nomDossierTropLong: 'Navnet er for langt (maks. {max} tegn).',

  // main/captures.ts, clicks.ts, transcripts.ts, app-api.ts
  captureIntrouvable: 'Dette skjermbildet finnes ikke lenger.',
  identifiantInvalide: 'Ugyldig ID.',
  texteInvalide: 'Ugyldig tekst.',

  // main/updates.ts
  majServeurInjoignable: 'Får ikke kontakt med oppdateringsserveren. Sjekk tilkoblingen.',
  majEchec: 'Søket etter oppdateringer mislyktes.',

  // main/transcription.ts
  transcriptionAnnulee: 'Transkripsjonen ble avbrutt.',
  modeleOccupe: 'Vent til den pågående transkripsjonen er ferdig før du sletter modellen.',
  modeleAbsent: 'Last ned transkripsjonsmodellen først.',
  transcriptionEchouee: 'Transkripsjonen mislyktes.',
  telechargementModeleImpossible:
    'Nedlastingen mislyktes. Sjekk internettilkoblingen og prøv igjen.',

  // main/whisper/model.ts
  modeleErreurHttp: 'Nedlastingen mislyktes (feil {status}).',
  modeleReponseVide: 'Nedlastingen mislyktes (tomt svar).',
  modeleFichierInattendu: 'Uventet modellfil.',
  modeleInterrompu: 'Nedlastingen ble avbrutt. Prøv igjen.',
  modeleAltere: 'Modellfilen {file} er skadet. Prøv igjen.',

  // main/whisper/engine.ts
  moteurArrete: 'Transkripsjonsmotoren stoppet.',
  transcriptionEchoueeDetail: 'Transkripsjonen mislyktes: {detail}',

  // main/ffmpeg.ts, media-tools.ts
  ffmpegIndisponible: 'ffmpeg er ikke tilgjengelig for denne plattformen.',
  ffmpegEchec: 'ffmpeg mislyktes (kode {code}): {detail}',
  miniatureImpossible: 'Kunne ikke lage miniatyrbilde: {detail}',
  pasDeSon: 'Denne videoen har ikke lyd.',
  extractionSonImpossible: 'Kunne ikke hente ut lyden: {detail}',

  // main/share.ts, media-api.ts
  dimensionsIllisibles: 'Kunne ikke lese videodimensjonene.',
  pasDeSousTitres: 'Denne videoen har ikke undertekster ennå.',
  policeIntrouvable: 'Fant ikke skrifttypen for undertekstene.',
  sousTitresInvalides: 'Ugyldige undertekster.',

  // main/montage.ts
  montageInvalide: 'Ugyldig redigering.',
  garderUnClip: 'Behold minst ett klipp.',
  tropDeClips: 'For mange klipp.',
  clipInvalide: 'Ugyldig klipp.',
  choisirAutreVideo: 'Velg en annen video.',
  montageEnCours: 'En redigering pågår allerede.',
  montageVide: 'Redigeringen er tom.',
  clipIntrouvable: 'Fant ikke et av klippene i redigeringen.',
  montageEchec: 'Redigeringen mislyktes: {detail}',

  // main/recorder-controller.ts
  conversionEchouee: 'Konverteringen av videoen mislyktes.',
  conversionEchoueeDetail: 'Konverteringen av videoen mislyktes. {detail}',
  enregistrementInacheve: 'Opptaket ble ikke avsluttet riktig.',
} satisfies Catalog['principal']
