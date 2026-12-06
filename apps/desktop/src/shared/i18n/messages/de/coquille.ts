import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Hauptnavigation',
  accueil: 'Start',
  maBibliotheque: 'Meine Bibliothek',
  aRegarderPlusTard: 'Später ansehen',
  historique: 'Verlauf',
  reglages: 'Einstellungen',
  miseAJourPrete: 'Update bereit',
  version: 'Version {version}',
  redemarrer: 'Neu starten',
  enregistrerVideo: 'Video aufnehmen',
  rechercher: 'Videos, Ordner und Transkripte durchsuchen',
  aLInstant: 'gerade eben',
  erreurAutorisations:
    'Sargo Clip hat keinen Zugriff auf Bildschirm, Kamera oder Mikrofon. Prüfen Sie die Berechtigungen.',
  erreurIntrouvable:
    'Die gewählte Kamera oder das gewählte Mikrofon wurde nicht gefunden. Wählen Sie ein anderes Gerät.',
  erreurOccupe: 'Die Kamera oder das Mikrofon wird bereits von einer anderen App verwendet.',
  erreurDemarrage: 'Die Aufnahme konnte nicht gestartet werden.',
  erreurInconnue: 'Ein Fehler ist aufgetreten. Versuchen Sie es gleich noch einmal.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
