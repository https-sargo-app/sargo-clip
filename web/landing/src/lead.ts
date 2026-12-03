import type { Os } from './config'

/** Coordonnées saisies dans le formulaire de téléchargement (champs de la maquette). */
export interface Lead {
  prenom: string
  nom: string
  email: string
  entreprise: string
  telephone: string
  consentement: boolean
  systeme: Os
}

export type LeadField = Exclude<keyof Lead, 'systeme'>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Messages d'erreur par champ ; un objet vide signifie que le formulaire est valide. */
export function validate(lead: Lead): Partial<Record<LeadField, string>> {
  const errors: Partial<Record<LeadField, string>> = {}
  if (!lead.prenom) errors.prenom = 'Indiquez votre prénom.'
  if (!lead.nom) errors.nom = 'Indiquez votre nom.'
  if (!lead.email) errors.email = 'Indiquez votre e-mail professionnel.'
  else if (!EMAIL.test(lead.email)) errors.email = 'Cette adresse e-mail n’est pas valide.'
  if (!lead.entreprise) errors.entreprise = 'Indiquez le nom de votre entreprise.'
  if (lead.telephone && lead.telephone.replace(/\D/g, '').length < 6) {
    errors.telephone = 'Ce numéro de téléphone n’est pas valide.'
  }
  if (!lead.consentement) errors.consentement = 'Cochez cette case pour continuer.'
  return errors
}

/**
 * Envoie les coordonnées à l'outil de Sargo Digital, si une adresse est configurée.
 * Ne lève jamais d'erreur et rend la main au plus tard après `timeoutMs` :
 * le téléchargement ne doit jamais dépendre de cet envoi.
 */
export async function sendLead(endpoint: string, lead: Lead, timeoutMs = 2500): Promise<void> {
  if (!endpoint) return
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
      keepalive: true,
      signal: controller.signal,
    })
  } catch {
    // Envoi impossible (réseau, CORS, délai) : le téléchargement continue.
  } finally {
    clearTimeout(timer)
  }
}
