import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Main navigation',
  accueil: 'Home',
  maBibliotheque: 'My library',
  aRegarderPlusTard: 'Watch later',
  historique: 'History',
  reglages: 'Settings',
  miseAJourPrete: 'Update ready',
  version: 'Version {version}',
  redemarrer: 'Restart',
  enregistrerVideo: 'Record a video',
  rechercher: 'Search videos, folders and transcripts',
  aLInstant: 'just now',
  erreurAutorisations:
    'Sargo Clip can’t access the screen, camera or microphone. Check your permissions.',
  erreurIntrouvable: 'The selected camera or microphone can’t be found. Choose another one.',
  erreurOccupe: 'The camera or microphone is already in use by another app.',
  erreurDemarrage: 'The recording couldn’t start.',
  erreurInconnue: 'Something went wrong. Try again in a moment.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
