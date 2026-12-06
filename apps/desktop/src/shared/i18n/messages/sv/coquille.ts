import type { Catalog } from '../../types'

export default {
  navigationPrincipale: 'Huvudnavigering',
  accueil: 'Hem',
  maBibliotheque: 'Mitt bibliotek',
  aRegarderPlusTard: 'Titta senare',
  historique: 'Historik',
  reglages: 'Inställningar',
  miseAJourPrete: 'Uppdatering klar',
  version: 'Version {version}',
  redemarrer: 'Starta om',
  enregistrerVideo: 'Spela in video',
  rechercher: 'Sök efter videor, mappar och transkriptioner',
  aLInstant: 'nyss',
  erreurAutorisations:
    'Sargo Clip har inte åtkomst till skärmen, kameran eller mikrofonen. Kontrollera behörigheterna.',
  erreurIntrouvable: 'Den valda kameran eller mikrofonen hittades inte. Välj en annan.',
  erreurOccupe: 'Kameran eller mikrofonen används redan av en annan app.',
  erreurDemarrage: 'Inspelningen kunde inte starta.',
  erreurInconnue: 'Något gick fel. Försök igen om en stund.',
  peripheriqueNumerote: '{nom} {numero}',
} satisfies Catalog['coquille']
