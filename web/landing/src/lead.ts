import type { Os } from './config'
import { texte } from './textes'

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
  if (!lead.prenom) errors.prenom = texte('erreurPrenom')
  if (!lead.nom) errors.nom = texte('erreurNom')
  if (!lead.email) errors.email = texte('erreurEmail')
  else if (!EMAIL.test(lead.email)) errors.email = texte('erreurEmailInvalide')
  if (!lead.entreprise) errors.entreprise = texte('erreurEntreprise')
  if (lead.telephone && lead.telephone.replace(/\D/g, '').length < 6) {
    errors.telephone = texte('erreurTelephone')
  }
  if (!lead.consentement) errors.consentement = texte('erreurConsentement')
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
