import { describe, expect, it } from 'vitest'
import { compteBloque, erreurDuService, lireInscription, VIDEOS_SANS_COMPTE } from './compte'
import frCapture from './i18n/messages/fr/capture'
import frCommun from './i18n/messages/fr/commun'
import frCompte from './i18n/messages/fr/compte'
import frReglages from './i18n/messages/fr/reglages'

describe('compte demandé après les premières vidéos', () => {
  it('bloque à partir de la troisième vidéo, seulement si le contrôle existe et sans compte', () => {
    expect(VIDEOS_SANS_COMPTE).toBe(2)
    const sans = { requis: true, active: false }
    expect(compteBloque({ ...sans, enregistrements: 0 })).toBe(false)
    expect(compteBloque({ ...sans, enregistrements: 1 })).toBe(false)
    expect(compteBloque({ ...sans, enregistrements: 2 })).toBe(true)
    expect(compteBloque({ ...sans, enregistrements: 40 })).toBe(true)
    expect(compteBloque({ requis: true, active: true, enregistrements: 40 })).toBe(false)
    expect(compteBloque({ requis: false, active: false, enregistrements: 40 })).toBe(false)
  })

  it('textes visibles : pas de « gratuit », activation, marque et licence', () => {
    expect(frCompte.titre).toBe('Créez votre compte en une minute')
    expect(frCommun.mentionAppel).toBe('Téléchargez le vôtre')
    expect(frCapture.bandeauInvitation).toBe('Téléchargez le vôtre : {url}')
    expect(frReglages.licenceTexte).toBe(
      'Application libre, publiée par Sargo Digital sous licence Apache 2.0.',
    )
    for (const texte of [
      frCompte.titre,
      frCompte.description,
      frCommun.mentionAppel,
      frCapture.bandeauInvitation,
      frReglages.licenceTexte,
    ]) {
      expect(texte.toLowerCase()).not.toMatch(/gratuit/)
    }
  })

  it('nettoie la saisie', () => {
    expect(
      lireInscription({
        email: '  Camille.Durand@Exemple.FR ',
        nom: '  Camille   Durand ',
        profil: 'entreprise',
        entreprise: ' Atelier  Durand ',
        consentement: true,
      }),
    ).toEqual({
      ok: true,
      demande: {
        email: 'camille.durand@exemple.fr',
        nom: 'Camille Durand',
        profil: 'entreprise',
        entreprise: 'Atelier Durand',
        consentement: true,
      },
    })
  })

  it('à titre personnel : pas d’entreprise, accord seulement s’il est donné', () => {
    expect(
      lireInscription({
        email: 'a@exemple.fr',
        nom: 'Ada',
        profil: 'personnel',
        entreprise: 'ignorée',
        consentement: 'oui',
      }),
    ).toEqual({
      ok: true,
      demande: {
        email: 'a@exemple.fr',
        nom: 'Ada',
        profil: 'personnel',
        entreprise: '',
        consentement: false,
      },
    })
  })

  it('refuse une saisie incomplète', () => {
    const base = { email: 'a@exemple.fr', nom: 'Ada', profil: 'entreprise', entreprise: 'Atelier' }
    expect(lireInscription({ ...base, email: 'pas-une-adresse' })).toEqual({
      ok: false,
      erreur: 'email',
    })
    expect(lireInscription({ ...base, email: 'a@b' })).toEqual({ ok: false, erreur: 'email' })
    expect(lireInscription({ ...base, nom: '  ' })).toEqual({ ok: false, erreur: 'nom' })
    expect(lireInscription({ ...base, entreprise: '' })).toEqual({
      ok: false,
      erreur: 'entreprise',
    })
    expect(lireInscription(null)).toEqual({ ok: false, erreur: 'email' })
  })

  it('traduit les codes d’erreur du service', () => {
    expect(erreurDuService('email_invalide')).toBe('email')
    expect(erreurDuService('patientez')).toBe('patientez')
    expect(erreurDuService('trop_de_demandes')).toBe('tropDeDemandes')
    expect(erreurDuService('code_faux')).toBe('codeFaux')
    expect(erreurDuService('code_absent')).toBe('codeExpire')
    expect(erreurDuService('trop_essais')).toBe('tropEssais')
    expect(erreurDuService('indisponible')).toBe('service')
    expect(erreurDuService(undefined)).toBe('service')
  })
})
