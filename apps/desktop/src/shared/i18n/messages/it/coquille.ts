import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Navigazione principale',
  accueil: 'Inizio',
  maBibliotheque: 'La mia libreria',
  aRegarderPlusTard: 'Guarda più tardi',
  historique: 'Cronologia',
  reglages: 'Impostazioni',
  miseAJourPrete: 'Aggiornamento pronto',
  version: 'Versione {version}',
  redemarrer: 'Riavvia',
  enregistrerVideo: 'Registra un video',
  rechercher: 'Cerca video, cartelle e trascrizioni',
  aLInstant: 'poco fa',
  erreurAutorisations:
    'Sargo Clip non ha accesso allo schermo, alla fotocamera o al microfono. Controlla le autorizzazioni.',
  erreurIntrouvable: 'Impossibile trovare la fotocamera o il microfono scelto. Scegline un altro.',
  erreurOccupe: 'La fotocamera o il microfono è già in uso da parte di un’altra app.',
  erreurDemarrage: 'Impossibile avviare la registrazione.',
  erreurInconnue: 'Si è verificato un errore. Riprova tra poco.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
