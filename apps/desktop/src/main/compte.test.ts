import { generateKeyPairSync, sign, type KeyObject } from 'node:crypto'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { CompteService, lireConfig, lirePreuve, type CompteConfig, type CompteDeps } from './compte'

const INSTALLATION = 'a3f1c2d4-5b6e-4f70-8a91-b2c3d4e5f607'

function paire() {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519')
  return {
    privee: privateKey,
    publique: publicKey.export({ format: 'der', type: 'spki' }).toString('base64'),
  }
}

/** Preuve telle que le service la signe : `<charge>.<signature>` en base64url. */
function preuve(privee: KeyObject, plus: Record<string, unknown> = {}) {
  const charge = Buffer.from(
    JSON.stringify({
      v: 1,
      compte: 'c-1',
      email: 'camille@exemple.fr',
      installation: INSTALLATION,
      emis_le: '2026-12-07T10:00:00.000Z',
      ...plus,
    }),
  )
  return `${charge.toString('base64url')}.${sign(null, charge, privee).toString('base64url')}`
}

interface Appel {
  url: string
  corps: Record<string, unknown>
}

let dir: string
const cles = paire()
const config: CompteConfig = { url: 'https://www.sargo.app', clePublique: cles.publique }
const demande = {
  email: ' Camille@Exemple.fr ',
  nom: 'Camille Durand',
  profil: 'entreprise' as const,
  entreprise: 'Atelier Durand',
  consentement: true,
}

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'sargo-compte-'))
})
afterEach(async () => {
  await rm(dir, { recursive: true, force: true })
})

function service(
  plus: Partial<CompteDeps> = {},
  repondre: (appel: Appel) => Response | Promise<Response> = () =>
    Response.json({ ok: true, expire_dans: 600 }),
) {
  const appels: Appel[] = []
  const s = new CompteService({
    path: join(dir, 'compte.json'),
    config,
    fetch: async (url, init) => {
      const appel = { url, corps: JSON.parse(String(init.body)) as Record<string, unknown> }
      appels.push(appel)
      return repondre(appel)
    },
    version: '1.3.0',
    platform: 'darwin',
    langue: () => 'fr',
    compterVideos: async () => 0,
    newId: () => INSTALLATION,
    ...plus,
  })
  return { s, appels }
}

const fichier = async () =>
  JSON.parse(await readFile(join(dir, 'compte.json'), 'utf8')) as Record<string, unknown>

describe('lireConfig', () => {
  it('demande une adresse et une clé Ed25519', () => {
    expect(lireConfig('https://www.sargo.app/', ` ${cles.publique}\n`)).toEqual(config)
    expect(lireConfig('http://127.0.0.1:8795', cles.publique)?.url).toBe('http://127.0.0.1:8795')
    expect(lireConfig(undefined, cles.publique)).toBeNull()
    expect(lireConfig('', '')).toBeNull()
    expect(lireConfig('https://www.sargo.app', undefined)).toBeNull()
    expect(lireConfig('www.sargo.app', cles.publique)).toBeNull()
    expect(lireConfig('https://www.sargo.app/api', cles.publique)).toBeNull()
    expect(lireConfig('https://www.sargo.app', 'pas une clé')).toBeNull()
    const rsa = generateKeyPairSync('rsa', { modulusLength: 2048 })
      .publicKey.export({ format: 'der', type: 'spki' })
      .toString('base64')
    expect(lireConfig('https://www.sargo.app', rsa)).toBeNull()
  })
})

describe('lirePreuve', () => {
  it('accepte la preuve du service pour cette installation seulement', () => {
    expect(lirePreuve(preuve(cles.privee), cles.publique, INSTALLATION)?.email).toBe(
      'camille@exemple.fr',
    )
    expect(lirePreuve(preuve(cles.privee), cles.publique, 'autre-installation')).toBeNull()
    expect(lirePreuve(preuve(paire().privee), cles.publique, INSTALLATION)).toBeNull()
    expect(lirePreuve(preuve(cles.privee, { v: 2 }), cles.publique, INSTALLATION)).toBeNull()
    const [charge, signature] = preuve(cles.privee).split('.')
    const autre = Buffer.from(
      JSON.stringify({ v: 1, email: 'x@exemple.fr', installation: INSTALLATION }),
    ).toString('base64url')
    expect(lirePreuve(`${autre}.${signature}`, cles.publique, INSTALLATION)).toBeNull()
    expect(lirePreuve(`${charge}.${signature}.x`, cles.publique, INSTALLATION)).toBeNull()
    expect(lirePreuve('nimportequoi', cles.publique, INSTALLATION)).toBeNull()
  })
})

describe('CompteService', () => {
  it('sans adresse de service : jamais de compte demandé', async () => {
    const { s } = service({ config: null, compterVideos: async () => 12 })
    await s.load()
    expect(s.etat()).toMatchObject({ requis: false, active: false, bloque: false })
    await s.noterEnregistrement()
    expect(s.bloque).toBe(false)
    await expect(s.inscrire(demande)).rejects.toMatchObject({ code: 'service' })
  })

  it('première ouverture : les vidéos déjà enregistrées comptent, l’installation est notée', async () => {
    const { s } = service({ compterVideos: async () => 5 })
    await s.load()
    expect(s.etat()).toMatchObject({ requis: true, enregistrements: 5, bloque: true })
    expect(await fichier()).toMatchObject({ installation: INSTALLATION, enregistrements: 5 })
    // Au lancement suivant, le fichier fait foi (la bibliothèque a pu être vidée).
    const suivant = service({ compterVideos: async () => 0, newId: () => 'autre' }).s
    await suivant.load()
    expect(suivant.etat().enregistrements).toBe(5)
  })

  it('deux vidéos libres, la troisième demande le compte', async () => {
    const changements: boolean[] = []
    const { s } = service({ onChange: (e) => changements.push(e.bloque) })
    await s.load()
    expect(s.bloque).toBe(false)
    await s.noterEnregistrement()
    expect(s.bloque).toBe(false)
    await s.noterEnregistrement()
    expect(s.bloque).toBe(true)
    expect(changements).toEqual([false, true])
    expect((await fichier())['enregistrements']).toBe(2)
  })

  it('inscription : saisie contrôlée avant tout envoi, puis demande au service', async () => {
    const { s, appels } = service()
    await s.load()
    await expect(s.inscrire({ ...demande, email: 'faux' })).rejects.toMatchObject({
      code: 'email',
      message: 'Adresse e-mail invalide.',
    })
    await expect(s.inscrire({ ...demande, entreprise: ' ' })).rejects.toMatchObject({
      code: 'entreprise',
    })
    expect(appels).toHaveLength(0)

    const etat = await s.inscrire(demande)
    expect(etat.enAttente).toBe('camille@exemple.fr')
    expect(etat.demande).toMatchObject({
      email: 'camille@exemple.fr',
      nom: 'Camille Durand',
      profil: 'entreprise',
      entreprise: 'Atelier Durand',
      consentement: true,
    })
    expect(appels).toEqual([
      {
        url: 'https://www.sargo.app/api/clip/inscription',
        corps: {
          email: 'camille@exemple.fr',
          nom: 'Camille Durand',
          profil: 'entreprise',
          entreprise: 'Atelier Durand',
          consentement: true,
          langue: 'fr',
          version: '1.3.0',
          systeme: 'mac',
          installation: INSTALLATION,
        },
      },
    ])
    expect((await fichier())['enAttente']).toBe('camille@exemple.fr')
    expect((await fichier())['demande']).toMatchObject({ email: 'camille@exemple.fr' })
    expect((await s.annulerDemande()).enAttente).toBeNull()
    expect((await fichier())['demande']).toBeNull()
  })

  it('renvoyer le code : disponible après une relance grâce à la demande conservée', async () => {
    const premier = service()
    await premier.s.load()
    await premier.s.inscrire(demande)
    expect(premier.appels).toHaveLength(1)

    // Relance : le formulaire n'a plus les champs, seul le profil fait foi.
    const suivant = service()
    await suivant.s.load()
    expect(suivant.s.etat()).toMatchObject({
      enAttente: 'camille@exemple.fr',
      demande: { email: 'camille@exemple.fr', nom: 'Camille Durand' },
    })
    const etat = await suivant.s.renvoyer()
    expect(etat.enAttente).toBe('camille@exemple.fr')
    expect(suivant.appels).toHaveLength(1)
    expect(suivant.appels[0]?.corps).toMatchObject({
      email: 'camille@exemple.fr',
      nom: 'Camille Durand',
      entreprise: 'Atelier Durand',
    })
  })

  it('renvoyer le code : sans demande en cours, le code a expiré', async () => {
    const { s } = service()
    await s.load()
    await expect(s.renvoyer()).rejects.toMatchObject({ code: 'codeExpire' })
  })

  it('plusieurs vidéos d’un coup (imports) : le compteur avance du même nombre', async () => {
    const { s } = service()
    await s.load()
    await s.noterEnregistrement(2)
    expect(s.etat()).toMatchObject({ enregistrements: 2, bloque: true })
    await s.noterEnregistrement(0)
    expect(s.etat().enregistrements).toBe(2)
  })

  it('code : la preuve du service active le compte, et il le reste au lancement suivant', async () => {
    const { s, appels } = service({ compterVideos: async () => 2 }, ({ url }) =>
      url.endsWith('/verification')
        ? Response.json({ ok: true, preuve: preuve(cles.privee) })
        : Response.json({ ok: true, expire_dans: 600 }),
    )
    await s.load()
    expect(s.bloque).toBe(true)
    await expect(s.verifier('123456')).rejects.toMatchObject({ code: 'codeExpire' })
    await s.inscrire({ ...demande, profil: 'personnel' })
    expect(appels[0]?.corps).toMatchObject({ profil: 'personnel', entreprise: null })
    await expect(s.verifier('12 34')).rejects.toMatchObject({ code: 'codeFaux' })
    expect(appels).toHaveLength(1)

    const etat = await s.verifier(' 123 456 ')
    expect(appels[1]).toEqual({
      url: 'https://www.sargo.app/api/clip/verification',
      corps: { email: 'camille@exemple.fr', code: '123456', installation: INSTALLATION },
    })
    expect(etat).toMatchObject({
      active: true,
      email: 'camille@exemple.fr',
      bloque: false,
      enAttente: null,
    })

    const suivant = service().s
    await suivant.load()
    expect(suivant.etat()).toMatchObject({ active: true, bloque: false, enregistrements: 2 })
    await suivant.noterEnregistrement()
    expect(suivant.bloque).toBe(false)
  })

  it('preuve illisible ici : rien n’est débloqué', async () => {
    for (const jeton of [
      preuve(paire().privee),
      preuve(cles.privee, { installation: 'autre' }),
      '',
    ]) {
      const { s } = service({ compterVideos: async () => 2 }, ({ url }) =>
        url.endsWith('/verification')
          ? Response.json({ ok: true, preuve: jeton })
          : Response.json({ ok: true }),
      )
      await s.load()
      await s.inscrire(demande)
      await expect(s.verifier('123456')).rejects.toMatchObject({ code: 'service' })
      expect(s.etat()).toMatchObject({ active: false, bloque: true })
      await rm(join(dir, 'compte.json'))
    }
  })

  it('fichier modifié à la main : une preuve fausse ou une autre installation ne valent rien', async () => {
    const base = { enregistrements: 9, enAttente: null }
    await writeFile(
      join(dir, 'compte.json'),
      JSON.stringify({ ...base, installation: INSTALLATION, preuve: preuve(paire().privee) }),
    )
    const faux = service().s
    await faux.load()
    expect(faux.etat()).toMatchObject({ active: false, bloque: true })

    await writeFile(
      join(dir, 'compte.json'),
      JSON.stringify({
        ...base,
        installation: 'copie-d-un-autre-poste',
        preuve: preuve(cles.privee),
      }),
    )
    const copie = service().s
    await copie.load()
    expect(copie.etat()).toMatchObject({ active: false, bloque: true })
  })

  it('erreurs du service et du réseau : message prêt à afficher', async () => {
    const cas: [Response | Error, string, string][] = [
      [
        Response.json({ erreur: 'patientez' }, { status: 429 }),
        'patientez',
        'patientez une minute',
      ],
      [Response.json({ erreur: 'code_faux' }, { status: 400 }), 'codeFaux', 'Code incorrect.'],
      [Response.json({ erreur: 'trop_essais' }, { status: 429 }), 'tropEssais', 'Trop d’essais'],
      [Response.json({ erreur: 'code_expire' }, { status: 400 }), 'codeExpire', 'plus valable'],
      [new Response('<html>', { status: 500 }), 'service', 'indisponible'],
      [Response.json({ pasOk: true }), 'service', 'indisponible'],
      [new Error('ENOTFOUND'), 'reseau', 'Connexion impossible'],
    ]
    for (const [reponse, code, texte] of cas) {
      const { s } = service({}, ({ url }) => {
        if (!url.endsWith('/verification')) return Response.json({ ok: true })
        if (reponse instanceof Error) throw reponse
        return reponse.clone()
      })
      await s.load()
      await s.inscrire(demande)
      const err = await s.verifier('123456').catch((e: unknown) => e)
      expect(err).toMatchObject({ code })
      expect((err as Error).message).toContain(texte)
      expect(s.etat().active).toBe(false)
    }
  })
})
