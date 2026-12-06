import type { Catalog } from '../../types'

export default {
  // Textes communs à plusieurs fenêtres
  annuler: 'Abbrechen',
  termine: 'Fertig',
  fermer: 'Schließen',
  camera: 'Kamera',
  apercuCamera: 'Kameravorschau',
  niveauMicro: 'Mikrofonpegel',
  notesOrateur: 'Sprechernotizen',
  couleurLibre: 'Eigene Farbe',
  aucuneCamera: 'Keine Kamera gefunden',
  pourcentage: '{value} %',
  secondes: '{seconds} s',

  // Blur.tsx
  flouTitre: 'Bereiche weichzeichnen',
  flouChoisirZones: 'Bereiche zum Weichzeichnen wählen',
  zoneFloutee: 'Weichgezeichneter Bereich',
  retirerZoneFloutee: 'Weichgezeichneten Bereich {number} entfernen',
  flouMaximum: { one: 'Höchstens {count} Bereich', other: 'Höchstens {count} Bereiche' },
  flouConsigne: 'Ziehen, um die Bereiche zum Weichzeichnen zu wählen',
  toutEffacer: 'Alle entfernen',

  // Bubble.tsx
  bulleTitre: 'Kamerablase',
  afficherCamera: 'Kamera einblenden',
  tailleEtFormeBulle: 'Größe und Form der Blase',
  tailleBulle: 'Größe der Blase',
  reglagesCamera: 'Kameraeinstellungen',
  fermerPanneauCamera: 'Kameraeinstellungen schließen',
  forme: 'Form',
  filtre: 'Filter',
  arrierePlan: 'Hintergrund',
  aucunArrierePlan: 'Kein Hintergrund',
  flouLeger: 'Leicht unscharf',
  flouFort: 'Stark unscharf',
  fondGrisClair: 'Hellgrauer Hintergrund',
  fondGris: 'Grauer Hintergrund',
  fondNoir: 'Schwarzer Hintergrund',
  imageArrierePlan: 'Hintergrundbild…',
  preparationDetourage: 'Freistellung wird vorbereitet…',
  arrierePlansIndisponibles:
    'Hintergründe sind auf diesem Computer nicht verfügbar (Grafikbeschleunigung erforderlich).',
  effetMiroir: 'Spiegeln',

  // CameraStage.tsx
  cameraSeule: 'Nur Kamera',
  imageCamera: 'Kamerabild',
  quitterPleinEcran: 'Vollbild beenden',
  pleinEcran: 'Vollbild',

  // Controls.tsx
  controlesEnregistrement: 'Aufnahmesteuerung',
  arreterEtTerminer: 'Stoppen und beenden',
  reprendre: 'Fortsetzen',
  pause: 'Pause',
  revenirEtRogner: 'Zurückspulen und kürzen',
  dureeEnregistree: 'Aufgenommene Dauer',
  microMuetDetail:
    'Kein Ton erkannt: Prüfen Sie, ob das Mikrofon stummgeschaltet oder nicht angeschlossen ist.',
  microMuet: 'Mikro stumm?',
  ajouterRepere: 'Markierung setzen',
  ajouterRepereRaccourci: 'Markierung setzen ({keys})',
  repereAjoute: 'Markierung {number} gesetzt',
  dessinerEcran: 'Auf Bildschirm zeichnen',
  recommencer: 'Neu beginnen',
  annulerEtSupprimer: 'Abbrechen und löschen',

  // Draw.tsx
  dessinEcran: 'Bildschirmzeichnung',
  outilsDessin: 'Zeichenwerkzeuge',

  // Notes.tsx
  notes: 'Notizen',
  terminer: 'Fertig',
  modifier: 'Bearbeiten',
  fermerNotes: 'Notizen schließen',
  texteNotes: 'Notiztext',
  notesExemple:
    '# Einleitung\nSchreiben Sie hier Ihre Notizen. Eine Zeile, die mit # beginnt, wird zur Überschrift.',
  aucuneNote: 'Keine Notizen. Wählen Sie „Bearbeiten“, um sie zu schreiben.',
  pauseDefilement: 'Bildlauf pausieren',
  lancerDefilement: 'Bildlauf starten',
  vitesse: 'Tempo',
  vitesseDefilement: 'Tempo des Bildlaufs',

  // Ready.tsx
  videoPrete: 'Ihr Video ist fertig',
  enregistreeLocalement: 'Auf diesem Computer als MP4 gespeichert.',
  afficherDansDossier: 'Im Ordner zeigen',
  ouvrirVideo: 'Video öffnen',
  partager: 'Teilen',
  refaireEnregistrement: 'Neu aufnehmen',
  finalisation: 'Video wird fertiggestellt…',
  conversionLocale: 'Umwandlung in MP4 auf diesem Computer.',
  conversionVideo: 'Videoumwandlung',

  // RecordZone.tsx
  choisirZone: 'Aufnahmebereich wählen',
  zoneConsigne: 'Ziehen, um den Aufnahmebereich zu wählen',

  // Studio.tsx
  fondStudio: 'Studiohintergrund',
  choisirFenetre: 'Fenster für die Aufnahme wählen',
  choisirFenetreNommee: '„{name}“ wählen',
  enregistrerFenetreNommee: 'Fenster „{name}“ aufnehmen',
  fenetresOuvertes: 'Geöffnete Fenster',
  rechercheFenetres: 'Fenster werden gesucht…',
  fenetreConsigne: 'Zeigen Sie auf ein Fenster und klicken Sie, um es aufzunehmen',
  fenetreChoisie: 'Gewähltes Fenster',

  // Trim.tsx
  secondesRognees: '{seconds} s gekürzt',
  retablir: 'Wiederherstellen',
  reprendreEnregistrement: 'Aufnahme fortsetzen',
  rognerFin: 'Ende der Aufnahme kürzen',
  dureeARogner: 'Zu kürzende Dauer',
  quitter: 'Schließen',
  rognerResume: 'werden gekürzt · bis zum Ende der Aufnahme wiederherstellbar',
  rogner: 'Kürzen',
} satisfies Catalog['enregistreur']
