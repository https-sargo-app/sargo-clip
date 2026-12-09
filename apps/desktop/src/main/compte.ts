/**
 * Compte Sargo Clip, côté processus principal (décision du 7 déc. 2026).
 *
 * - compte les vidéos (enregistrement ou import) et bloque la suivante tant que le compte n'est
 *   pas activé ;
 * - envoie la demande de compte puis le code au service (`/api/clip/inscription` et
 *   `/api/clip/verification` de sargo.app) : ce sont, avec le modèle de transcription et les mises
 *   à jour, les seuls accès réseau de l'application ;
 * - garde la preuve signée remise par le service et la contrôle hors connexion, à chaque
 *   lancement, avec la clé publique fournie à la construction ;
 * - conserve la demande en cours pour pouvoir renvoyer le code après une relance.
 *
 * Sans adresse de service ni clé (`MAIN_VITE_COMPTES_URL`, `MAIN_VITE_COMPTES_CLE`), le contrôle
 * n'existe pas : l'application reste utilisable sans compte.
 */
import { createPublicKey, randomUUID, verify } from 'node:crypto'
import type { CompteOperations } from '../shared/api-ops'
import {
  compteBloque,
  erreurDuService,
  lireInscription,
  type CompteErreur,
  type CompteEtat,
  type CompteInscription,
} from '../shared/compte'
import { t, type Key } from '../shared/i18n'
import { readJson, writeJson } from './files'
import { LibraryError } from './library'

export interface CompteConfig {
  /** Origine du service, sans barre finale : `https://www.sargo.app`. */
  url: string
  /** Clé publique Ed25519 (SPKI DER en base64) qui contrôle les preuves. */
  clePublique: string
}

/** Configuration valide, ou null : le contrôle est alors désactivé. */
export function lireConfig(url: string | undefined, cle: string | undefined): CompteConfig | null {
  const origine = url?.trim().replace(/\/+$/, '') ?? ''
  const clePublique = cle?.trim() ?? ''
  if (!/^https?:\/\/[^\s/]+$/.test(origine) || !clePublique) return null
  try {
    if (createPublicKey(cleDer(clePublique)).asymmetricKeyType !== 'ed25519') return null
  } catch {
    return null
  }
  return { url: origine, clePublique }
}

const cleDer = (base64: string) =>
  ({ key: Buffer.from(base64, 'base64'), format: 'der', type: 'spki' }) as const

export interface Preuve {
  v: 1
  compte: string
  email: string
  installation: string
  emis_le: string
}

/** Preuve du service : `<charge>.<signature>` en base64url. Null si elle ne vaut rien ici. */
export function lirePreuve(
  jeton: string,
  clePublique: string,
  installation: string,
): Preuve | null {
  try {
    const [charge, signature, reste] = jeton.split('.')
    if (!charge || !signature || reste !== undefined) return null
    const octets = Buffer.from(charge, 'base64url')
    const cle = createPublicKey(cleDer(clePublique))
    if (!verify(null, octets, cle, Buffer.from(signature, 'base64url'))) return null
    const p = JSON.parse(octets.toString('utf8')) as Partial<Preuve>
    if (p.v !== 1 || typeof p.email !== 'string' || p.installation !== installation) return null
    return p as Preuve
  } catch {
    return null
  }
}

interface Fichier {
  installation: string
  enregistrements: number
  preuve: string | null
  enAttente: string | null
  /** Demande conservée pour renvoyer le code après une relance (absente des anciens fichiers). */
  demande: CompteInscription | null
}

const estDemande = (v: unknown): v is CompteInscription => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  return (
    typeof o['email'] === 'string' &&
    typeof o['nom'] === 'string' &&
    (o['profil'] === 'entreprise' || o['profil'] === 'personnel') &&
    typeof o['entreprise'] === 'string' &&
    typeof o['consentement'] === 'boolean'
  )
}

const estFichier = (v: unknown): v is Fichier => {
  if (typeof v !== 'object' || v === null) return false
  const o = v as Record<string, unknown>
  if (
    typeof o['installation'] !== 'string' ||
    typeof o['enregistrements'] !== 'number' ||
    !Number.isFinite(o['enregistrements']) ||
    !(o['preuve'] === null || typeof o['preuve'] === 'string') ||
    !(o['enAttente'] === null || typeof o['enAttente'] === 'string')
  ) {
    return false
  }
  // Anciens fichiers sans `demande` : acceptés, la demande sera nulle.
  if (!('demande' in o) || o['demande'] === null) return true
  return estDemande(o['demande'])
}

const TEXTES: Record<CompteErreur, Key> = {
  email: 'compte.erreurEmail',
  nom: 'compte.erreurNom',
  entreprise: 'compte.erreurEntreprise',
  patientez: 'compte.erreurPatientez',
  tropDeDemandes: 'compte.erreurTropDeDemandes',
  codeFaux: 'compte.erreurCodeFaux',
  codeExpire: 'compte.erreurCodeExpire',
  tropEssais: 'compte.erreurTropEssais',
  reseau: 'compte.erreurReseau',
  service: 'compte.erreurService',
}

const STATUTS: Partial<Record<CompteErreur, number>> = {
  patientez: 429,
  tropDeDemandes: 429,
  tropEssais: 429,
  reseau: 503,
  service: 502,
}

/** Erreur prête à afficher, transmise aux fenêtres comme les erreurs de la bibliothèque. */
const erreur = (code: CompteErreur) => new LibraryError(STATUTS[code] ?? 400, code, t(TEXTES[code]))

const SYSTEMES: Record<string, 'mac' | 'windows' | 'linux'> = {
  darwin: 'mac',
  win32: 'windows',
  linux: 'linux',
}

export interface CompteDeps {
  /** Fichier du profil : identifiant d'installation, compteur, preuve. */
  path: string
  config: CompteConfig | null
  fetch: (url: string, init: RequestInit) => Promise<Response>
  version: string
  platform: string
  langue: () => string
  /** Vidéos déjà dans la bibliothèque : valeur de départ du compteur à la première ouverture. */
  compterVideos: () => Promise<number>
  onChange?: (etat: CompteEtat) => void
  newId?: () => string
}

export class CompteService {
  private data: Fichier = {
    installation: '',
    enregistrements: 0,
    preuve: null,
    enAttente: null,
    demande: null,
  }
  private preuve: Preuve | null = null

  constructor(private readonly deps: CompteDeps) {}

  /** À appeler une fois au démarrage, avant d'ouvrir la barre de lancement. */
  async load(): Promise<void> {
    const lu = await readJson<Fichier | null>(this.deps.path, null, (v): v is Fichier | null =>
      estFichier(v),
    )
    if (lu) {
      this.data = {
        ...lu,
        enregistrements: Math.max(0, Math.floor(lu.enregistrements)),
        demande: lu.demande ?? null,
      }
    } else {
      // Première ouverture avec cette version : les vidéos déjà présentes comptent
      // (pas de remise à zéro pour les installations existantes).
      const deja = await this.deps.compterVideos().catch(() => 0)
      this.data = {
        installation: (this.deps.newId ?? randomUUID)(),
        enregistrements: deja,
        preuve: null,
        enAttente: null,
        demande: null,
      }
      await this.save()
    }
    this.controlerPreuve()
  }

  private controlerPreuve() {
    const { config } = this.deps
    this.preuve =
      config && this.data.preuve
        ? lirePreuve(this.data.preuve, config.clePublique, this.data.installation)
        : null
  }

  private save() {
    return writeJson(this.deps.path, this.data)
  }

  etat(): CompteEtat {
    const requis = this.deps.config !== null
    const active = this.preuve !== null
    const { enregistrements, enAttente, demande } = this.data
    return {
      requis,
      active,
      email: this.preuve?.email ?? null,
      enregistrements,
      bloque: compteBloque({ requis, active, enregistrements }),
      enAttente: active ? null : enAttente,
      demande: active ? null : demande,
    }
  }

  /** Un nouvel enregistrement ou import demande d'abord le compte. */
  get bloque(): boolean {
    return this.etat().bloque
  }

  /** Une ou plusieurs vidéos viennent d'être ajoutées à la bibliothèque (enregistrement ou import). */
  async noterEnregistrement(nombre = 1): Promise<void> {
    const n = Math.max(0, Math.floor(nombre))
    if (n === 0) return
    this.data.enregistrements += n
    await this.save()
    this.deps.onChange?.(this.etat())
  }

  private async poster(chemin: string, corps: unknown): Promise<Record<string, unknown>> {
    const { config } = this.deps
    if (!config) throw erreur('service')
    let reponse: Response
    try {
      reponse = await this.deps.fetch(`${config.url}${chemin}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(corps),
        signal: AbortSignal.timeout(20_000),
      })
    } catch {
      throw erreur('reseau')
    }
    const json = (await reponse.json().catch(() => null)) as Record<string, unknown> | null
    if (!reponse.ok) throw erreur(erreurDuService(json?.['erreur']))
    if (!json || json['ok'] !== true) throw erreur('service')
    return json
  }

  private async envoyerInscription(demande: CompteInscription): Promise<CompteEtat> {
    await this.poster('/api/clip/inscription', {
      email: demande.email,
      nom: demande.nom,
      profil: demande.profil,
      entreprise: demande.profil === 'entreprise' ? demande.entreprise : null,
      consentement: demande.consentement,
      langue: this.deps.langue(),
      version: this.deps.version,
      systeme: SYSTEMES[this.deps.platform] ?? null,
      installation: this.data.installation,
    })
    this.data.enAttente = demande.email
    this.data.demande = demande
    await this.save()
    return this.etat()
  }

  /** Envoie la demande de compte : le service expédie un code à l'adresse donnée. */
  async inscrire(brut: unknown): Promise<CompteEtat> {
    const lu = lireInscription(brut)
    if (!lu.ok) throw erreur(lu.erreur)
    return this.envoyerInscription(lu.demande)
  }

  /**
   * Renvoie le code avec la demande déjà enregistrée (après une relance, le formulaire
   * n'a plus les champs en mémoire : on s'appuie sur `demande` dans le profil).
   */
  async renvoyer(): Promise<CompteEtat> {
    const demande = this.data.demande
    if (!demande || !this.data.enAttente) throw erreur('codeExpire')
    return this.envoyerInscription(demande)
  }

  /** Envoie le code reçu par e-mail ; en retour, la preuve qui active le compte. */
  async verifier(code: unknown): Promise<CompteEtat> {
    const { config } = this.deps
    const email = this.data.enAttente
    if (!config || !email) throw erreur('codeExpire')
    const saisi = typeof code === 'string' ? code.replace(/\s+/g, '') : ''
    if (!/^\d{6}$/.test(saisi)) throw erreur('codeFaux')
    const json = await this.poster('/api/clip/verification', {
      email,
      code: saisi,
      installation: this.data.installation,
    })
    const jeton = typeof json['preuve'] === 'string' ? json['preuve'] : ''
    // Une preuve que cette application ne saurait pas relire ne débloque rien.
    if (!lirePreuve(jeton, config.clePublique, this.data.installation)) throw erreur('service')
    this.data.preuve = jeton
    this.data.enAttente = null
    this.data.demande = null
    await this.save()
    this.controlerPreuve()
    const etat = this.etat()
    this.deps.onChange?.(etat)
    return etat
  }

  /** « Modifier l'adresse » : oublie la demande en cours. */
  async annulerDemande(): Promise<CompteEtat> {
    this.data.enAttente = null
    this.data.demande = null
    await this.save()
    return this.etat()
  }
}

export function compteOperations(service: CompteService): {
  [K in keyof CompteOperations]: (
    ...args: CompteOperations[K]['args']
  ) => Promise<CompteOperations[K]['result']>
} {
  return {
    'compte.etat': async () => service.etat(),
    'compte.inscrire': (demande) => service.inscrire(demande),
    'compte.renvoyer': () => service.renvoyer(),
    'compte.verifier': (code) => service.verifier(code),
    'compte.annulerDemande': () => service.annulerDemande(),
  }
}
