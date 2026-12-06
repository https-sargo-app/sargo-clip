import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Hovednavigation',
  accueil: 'Hjem',
  maBibliotheque: 'Mit bibliotek',
  aRegarderPlusTard: 'Se senere',
  historique: 'Historik',
  reglages: 'Indstillinger',
  miseAJourPrete: 'Opdatering klar',
  version: 'Version {version}',
  redemarrer: 'Genstart',
  enregistrerVideo: 'Optag video',
  rechercher: 'Søg i videoer, mapper og transskriptioner',
  aLInstant: 'lige nu',
  erreurAutorisations:
    'Sargo Clip har ikke adgang til skærmen, kameraet eller mikrofonen. Tjek tilladelserne.',
  erreurIntrouvable: 'Det valgte kamera eller den valgte mikrofon blev ikke fundet. Vælg en anden.',
  erreurOccupe: 'Kameraet eller mikrofonen bruges allerede af en anden app.',
  erreurDemarrage: 'Optagelsen kunne ikke starte.',
  erreurInconnue: 'Der opstod en fejl. Prøv igen om lidt.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
