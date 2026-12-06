import type { Catalog } from '../../types'

export default {
  // screens/reglages/Reglages.tsx — title, tabs, shared buttons
  titre: 'Einstellungen',
  ongletGeneral: 'Allgemein',
  ongletEnregistrement: 'Aufnahme',
  ongletSousTitres: 'Untertitel',
  ongletDonnees: 'Daten',
  ongletAPropos: 'Über',
  enregistrer: 'Speichern',
  annuler: 'Abbrechen',
  supprimer: 'Löschen',
  modificationsEnregistrees: 'Änderungen gespeichert',

  // screens/reglages/Reglages.tsx — General › Language
  langue: 'Sprache',
  langueOrdinateur: 'Sprache des Computers',
  langueRedemarrage: 'Die neue Sprache gilt nach dem Neustart von Sargo Clip.',
  redemarrerMaintenant: 'Jetzt neu starten',

  // screens/reglages/Reglages.tsx — General › Sharing folder
  partageTitre: 'Freigabeordner',
  partageLead:
    'Synchronisierter Ordner (OneDrive, Google Drive, Dropbox, iCloud…), in den „An meinen Freigabeordner senden“ Ihre Videos kopiert.',
  aucunDossier: 'Kein Ordner gewählt.',
  changerDossier: 'Ordner ändern…',
  choisirDossier: 'Ordner wählen…',
  retirer: 'Entfernen',

  // screens/reglages/Reglages.tsx — General › Updates
  majTitre: 'Updates',
  majLead: 'Neue Versionen werden auf der GitHub-Seite des Projekts veröffentlicht.',
  majAuDemarrage: 'Beim Start suchen',
  majAuDemarrageAide:
    'Nur die Nummer der neuesten Version wird abgefragt; es werden keine Daten gesendet.',

  // screens/reglages/Reglages.tsx — Recording
  recTitre: 'Aufnahme',
  recLead: 'Gilt für jede neue Aufnahme.',
  qualiteVideo: 'Videoqualität',
  qualiteAuto: 'Auto',
  qualiteAide: 'Auto: Auflösung des Bildschirms, bis 1440p. 4K erzeugt größere Dateien.',
  compteARebours: 'Countdown',
  compteAReboursAide: 'Drei Sekunden vor dem Start',
  inverserCamera: 'Kamera spiegeln',
  inverserCameraAide: 'Spiegeleffekt auf der Blase',
  sonOrdinateur: 'Computerton',
  sonOrdinateurAide: 'Zusammen mit dem Mikrofon aufgenommen (Videos, Musik, Mitteilungen)',
  surlignerClics: 'Klicks hervorheben',
  surlignerClicsAideMac:
    'Im Modus Bildschirm oder Bereich. macOS fragt nach der Berechtigung „Eingabeüberwachung“.',
  surlignerClicsAide: 'Im Modus Bildschirm oder Bereich: ein roter Kreis bei jedem Klick',
  zoomClics: 'Zoom auf Klicks',
  zoomClicsAide: 'Im Modus Bildschirm oder Bereich: Zooms werden beim Schnitt vorgeschlagen',
  masquerIcones: 'Desktopsymbole ausblenden',
  masquerIconesAide: 'Während der Aufnahme; danach erscheinen sie wieder',
  raccourcisTitre: 'Tastenkombinationen',
  raccourciDemarrer: 'Starten / Stoppen',
  raccourciRepere: 'Markierung setzen (während der Aufnahme)',
  raccourciCapture: 'Screenshot',
  raccourciRechercher: 'Suchen',

  // screens/reglages/Reglages.tsx — Captions
  sousTitresTitre: 'Untertitel',
  sousTitresLead: 'Transkription auf diesem Computer, ohne das Audio zu senden.',
  genererAuto: 'Automatisch erstellen',
  genererAutoAide: 'Direkt nach der Aufnahme, sobald das Modell installiert ist',
  langueParlee: 'Gesprochene Sprache',
  detecter: 'Erkennen',
  langueFr: 'Französisch',
  langueEn: 'Englisch',
  langueEs: 'Spanisch',
  langueDe: 'Deutsch',
  langueIt: 'Italienisch',
  languePt: 'Portugiesisch',
  langueNl: 'Niederländisch',
  langueAr: 'Arabisch',

  // screens/reglages/Reglages.tsx — Captions › Transcription model
  modeleSupprime: 'Transkriptionsmodell gelöscht',
  modeleTitre: 'Transkriptionsmodell',
  modeleLead: 'Whisper, einmalig heruntergeladen und dann offline genutzt.',
  modeleTelechargement: 'Download: {received} von {total}',
  modeleProgression: 'Download des Modells',
  annulerTelechargement: 'Download abbrechen',
  modeleInstalle: 'Installiert · {size}',
  supprimerModele: 'Modell löschen…',
  modeleNonInstalle: 'Nicht installiert · {size} zum Herunterladen',
  telechargerModele: 'Modell herunterladen',
  supprimerModeleTitre: 'Transkriptionsmodell löschen?',
  supprimerModeleTexte:
    'Bereits erstellte Untertitel bleiben erhalten. Um neue Videos zu transkribieren, müssen Sie das Modell ({size}) erneut herunterladen.',

  // screens/reglages/Reglages.tsx — Data
  stockageTitre: 'Speicher',
  stockageLead: 'Ihre Videos bleiben auf diesem Computer.',
  stockageUtilise: {
    one: '{size} belegt · {count} Video',
    other: '{size} belegt · {count} Videos',
  },
  ouvrirDossier: 'Ordner öffnen',
  conservationTitre: 'Aufbewahrung',
  conservationLead:
    'Archivierte Videos wandern nach dieser Frist in den Papierkorb und werden 30 Tage später gelöscht.',
  conservationLabel: 'Aufbewahrung archivierter Videos',
  conservation6Mois: '6 Monate',
  conservation1An: '1 Jahr',
  conservation2Ans: '2 Jahre',
  conservationJamais: 'Nie',

  // screens/reglages/Reglages.tsx — About
  version: 'Version {version}',
  licenceTexte:
    'Freie und kostenlose App, veröffentlicht von Sargo Digital unter der Lizenz Apache 2.0.',
  redemarrerInstaller: 'Neu starten und installieren',
  ouvrirPageProjet: 'Projektseite öffnen',
  rechercherMaj: 'Nach Updates suchen',
  licencesTitre: 'Lizenzen und Quellcode',
  licencesLead:
    'Sargo Clip basiert auf freier Software, darunter Electron, FFmpeg (GPL-Lizenz) und ONNX Runtime. Der Quellcode der App und der von FFmpeg sind verfügbar.',
  voirLicences: 'Lizenzen anzeigen',
  codeSource: 'Quellcode',
  confidentialiteTitre: 'Datenschutz',
  confidentialiteLead:
    'Kein Konto, keine Nutzungsstatistiken. Ihre Videos, Transkripte und Einstellungen bleiben auf diesem Computer. Das Internet wird nur genutzt, um das Transkriptionsmodell herunterzuladen (wenn Sie zustimmen) und nach Updates zu suchen (abschaltbar).',

  // settings/useUpdates.ts — update status
  majEtatAucune: 'Seit dem Start wurde nicht nach Updates gesucht.',
  majEtatRecherche: 'Suche nach einer neuen Version…',
  majEtatAJour: 'Sie haben die neueste Version.',
  majEtatDisponible: 'Version {version} verfügbar, wird geladen…',
  majEtatTelechargement: 'Version {version} wird geladen: {percent} %',
  majEtatPrete: 'Version {version} ist bereit. Starten Sie neu, um sie zu installieren.',
  majEtatNonPrisEnCharge:
    'Automatische Updates sind in der installierten App verfügbar. Neue Versionen können von der Projektseite heruntergeladen werden.',
} satisfies Catalog['reglages']
