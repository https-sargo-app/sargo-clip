/**
 * Compte Sargo Clip (décision du 7 déc. 2026, précisions du 9 déc. 2026 — voir `docs/DECISIONS.md`).
 *
 * Les deux premières vidéos (enregistrées ou importées) passent sans rien demander. Ensuite,
 * l'application demande un compte : e-mail vérifié par un code, nom, entreprise ou
 * « à titre personnel ». Le contrôle est fait par l'application elle-même, quel que soit le
 * lieu du téléchargement. Les vidéos ne quittent jamais l'ordinateur : seules ces informations
 * sont envoyées.
 */

/** Vidéos (enregistrement ou import) autorisées avant que le compte soit demandé. */
export const VIDEOS_SANS_COMPTE = 2

export type CompteProfil = 'entreprise' | 'personnel'

export interface CompteInscription {
  email: string
  nom: string
  profil: CompteProfil
  /** Ignorée pour un compte « à titre personnel ». */
  entreprise: string
  /** Accord pour recevoir les nouvelles de Sargo Digital (non coché par défaut). */
  consentement: boolean
}

export interface CompteEtat {
  /** Le contrôle existe dans cette version (adresse du service et clé fournies à la construction). */
  requis: boolean
  /** Compte activé sur cet ordinateur. */
  active: boolean
  email: string | null
  /**
   * Vidéos comptées depuis l'installation (enregistrements et imports ; les suppressions ne
   * font pas baisser le compteur).
   */
  enregistrements: number
  /** Un nouvel enregistrement ou import demande d'abord le compte. */
  bloque: boolean
  /** Adresse à laquelle un code vient d'être envoyé. */
  enAttente: string | null
  /**
   * Demande conservée tant qu'un code est attendu : permet de renvoyer le code après une
   * relance de l'application, sans tout ressaisir.
   */
  demande: CompteInscription | null
}

export const compteBloque = (o: { requis: boolean; active: boolean; enregistrements: number }) =>
  o.requis && !o.active && o.enregistrements >= VIDEOS_SANS_COMPTE

/** Erreurs montrées à l'utilisateur (textes dans l'espace `compte` des catalogues). */
export type CompteErreur =
  | 'email'
  | 'nom'
  | 'entreprise'
  | 'patientez'
  | 'tropDeDemandes'
  | 'codeFaux'
  | 'codeExpire'
  | 'tropEssais'
  | 'reseau'
  | 'service'

const DU_SERVICE: Record<string, CompteErreur> = {
  email_invalide: 'email',
  nom_requis: 'nom',
  entreprise_requise: 'entreprise',
  patientez: 'patientez',
  trop_de_demandes: 'tropDeDemandes',
  code_faux: 'codeFaux',
  code_expire: 'codeExpire',
  // Aucun code en attente pour cette installation : il faut en redemander un.
  code_absent: 'codeExpire',
  trop_essais: 'tropEssais',
}

/** Code d'erreur renvoyé par le service (`erreur`) → erreur montrée à l'utilisateur. */
export const erreurDuService = (code: unknown): CompteErreur =>
  (typeof code === 'string' ? DU_SERVICE[code] : undefined) ?? 'service'

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/

/**
 * Contrôle de la saisie avant tout envoi (le service refait le sien). Renvoie la demande
 * nettoyée, ou l'erreur à montrer.
 */
export function lireInscription(
  brut: unknown,
): { ok: true; demande: CompteInscription } | { ok: false; erreur: CompteErreur } {
  const o = (typeof brut === 'object' && brut !== null ? brut : {}) as Record<string, unknown>
  const texte = (v: unknown, max: number) =>
    typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : ''
  const email = typeof o['email'] === 'string' ? o['email'].trim().toLowerCase() : ''
  if (email.length > 254 || !EMAIL_RE.test(email)) return { ok: false, erreur: 'email' }
  const nom = texte(o['nom'], 120)
  if (!nom) return { ok: false, erreur: 'nom' }
  const profil: CompteProfil = o['profil'] === 'personnel' ? 'personnel' : 'entreprise'
  const entreprise = profil === 'entreprise' ? texte(o['entreprise'], 160) : ''
  if (profil === 'entreprise' && !entreprise) return { ok: false, erreur: 'entreprise' }
  return {
    ok: true,
    demande: { email, nom, profil, entreprise, consentement: o['consentement'] === true },
  }
}
