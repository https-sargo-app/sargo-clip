import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Hovednavigasjon',
  accueil: 'Hjem',
  maBibliotheque: 'Mitt bibliotek',
  aRegarderPlusTard: 'Se senere',
  historique: 'Historikk',
  reglages: 'Innstillinger',
  miseAJourPrete: 'Oppdatering klar',
  version: 'Versjon {version}',
  redemarrer: 'Start på nytt',
  enregistrerVideo: 'Ta opp en video',
  rechercher: 'Søk i videoer, mapper og transkripsjoner',
  aLInstant: 'akkurat nå',
  erreurAutorisations:
    'Sargo Clip har ikke tilgang til skjermen, kameraet eller mikrofonen. Sjekk tillatelsene.',
  erreurIntrouvable: 'Finner ikke valgt kamera eller mikrofon. Velg et annet.',
  erreurOccupe: 'Kameraet eller mikrofonen brukes allerede av en annen app.',
  erreurDemarrage: 'Opptaket kunne ikke starte.',
  erreurInconnue: 'Noe gikk galt. Prøv igjen om litt.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
