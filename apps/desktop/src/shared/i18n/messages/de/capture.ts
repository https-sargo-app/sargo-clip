import type { Catalog } from '../../types'

export default {
  // screens/capture/Captures.tsx
  nbCaptures: { one: '{count} Screenshot', other: '{count} Screenshots' },
  nbAnnotations: { one: '{count} Anmerkung', other: '{count} Anmerkungen' },
  captureSupprimee: 'Screenshot in den Papierkorb verschoben',
  aucuneCapture: 'Keine Screenshots',
  aucuneCaptureTexte:
    'Erfassen Sie einen Bildschirmbereich, versehen Sie ihn mit Anmerkungen und teilen Sie das Bild mit einem Klick.',
  prendreCapture: 'Screenshot aufnehmen',
  ouRaccourci: 'oder {keys}',
  supprimerCapture: '„{title}“ löschen',
  supprimerCaptureTitre: 'Diesen Screenshot löschen?',
  supprimerCaptureTexte:
    'Das Bild wird mit seinen Anmerkungen in den Papierkorb des Computers verschoben.',
  annuler: 'Abbrechen',
  supprimer: 'Löschen',

  // screens/capture/Zone.tsx
  choisirZone: 'Bereich für den Screenshot wählen',
  glisserZone: 'Ziehen, um einen Bereich auszuwählen',
  toutEcran: 'Ganzer Bildschirm',

  // screens/capture/CaptureEditor.tsx
  retourCaptures: 'Zurück zu den Screenshots',
  imageCopiee: 'Bild in die Zwischenablage kopiert',
  imageTelechargee: 'Bild heruntergeladen',
  telechargementEchoue: 'Der Download ist fehlgeschlagen.',
  echapRevenir: 'Esc, um zum Editor zurückzukehren',
  quitter: 'Verlassen',
  retourBibliotheque: 'Zurück zur Bibliothek',
  enregistrementEnCours: 'Wird gespeichert…',
  enregistree: 'Gespeichert',
  afficherDossier: 'Im Ordner zeigen',
  telechargerPng: '.png herunterladen',
  copierImage: 'Bild kopieren',
  outilsAnnotation: 'Anmerkungswerkzeuge',
  couleur: 'Farbe {name}',
  annotations: 'Anmerkungen',
  aucuneAnnotation:
    'Wählen Sie links ein Werkzeug und zeichnen Sie dann auf das Bild. Die Unschärfe verbirgt vertrauliche Informationen.',
  supprimerAnnotation: 'Anmerkung „{title}“ löschen',
  transformerVideo: 'In Video umwandeln',
  transformerVideoTexte:
    'Erklären Sie diesen Screenshot laut: Sargo Clip zeigt das Bild im Vollbild und öffnet den Rekorder.',
  commenterVideo: 'Per Video kommentieren',
  nouvelleCapture: 'Neuer Screenshot',
  texteAnnotation: 'Anmerkungstext',
  votreTexte: 'Ihr Text',

  // screens/capture/exportPng.ts and brandBand.ts
  lectureImpossible: 'Lesen nicht möglich',
  canevasIndisponible: 'Zeichenfläche nicht verfügbar',
  exportImpossible: 'Export nicht möglich',
  bandeauInvitation: 'Jetzt kostenlos herunterladen: {url}',

  // capture/engine.ts
  enregistrementNonDemarre: 'Die Aufnahme konnte nicht gestartet werden.',
  enregistrementInterrompu: 'Die Aufnahme wurde unterbrochen.',
} satisfies Catalog['capture']
