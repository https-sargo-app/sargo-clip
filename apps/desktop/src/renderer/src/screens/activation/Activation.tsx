import { Button, Field, Seg, Switch } from '@sargo/ui'
import { useEffect, useId, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CompteEtat, CompteProfil } from '../../../../shared/compte'
import { t } from '../../../../shared/i18n'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { routes } from '../../routes'
import s from './Activation.module.css'

/**
 * Compte demandé après les deux premières vidéos (décision du 7 déc. 2026) : e-mail, nom,
 * entreprise ou « à titre personnel », puis le code reçu par e-mail. Les vidéos restent sur
 * l'ordinateur ; seules ces informations sont envoyées à Sargo Digital.
 */
export function Activation() {
  const navigate = useNavigate()
  const [etat, setEtat] = useState<CompteEtat | null>(null)
  const [email, setEmail] = useState('')
  const [nom, setNom] = useState('')
  const [profil, setProfil] = useState<CompteProfil>('entreprise')
  const [entreprise, setEntreprise] = useState('')
  const [consentement, setConsentement] = useState(false)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const consentId = useId()

  useEffect(() => {
    void api('compte.etat').then(
      (suivant) => {
        setEtat(suivant)
        // Après une relance : reprendre la demande conservée pour renvoyer le code.
        if (suivant.demande) {
          setEmail(suivant.demande.email)
          setNom(suivant.demande.nom)
          setProfil(suivant.demande.profil)
          setEntreprise(suivant.demande.entreprise)
          setConsentement(suivant.demande.consentement)
        }
      },
      (err: unknown) => setError(errorMessage(err)),
    )
  }, [])

  // Compte déjà activé, ou pas demandé dans cette version : rien à faire ici.
  useEffect(() => {
    if (etat && (etat.active || !etat.requis)) navigate(routes.bibliotheque, { replace: true })
  }, [etat, navigate])

  const run = (action: () => Promise<void>) => {
    if (busy) return
    setBusy(true)
    setError(null)
    void action()
      .catch((err: unknown) => setError(errorMessage(err)))
      .finally(() => setBusy(false))
  }

  const demander = () =>
    run(async () => {
      setEtat(await api('compte.inscrire', { email, nom, profil, entreprise, consentement }))
      setCode('')
    })

  const onInscription = (event: FormEvent) => {
    event.preventDefault()
    demander()
  }

  const onCode = (event: FormEvent) => {
    event.preventDefault()
    run(async () => {
      const next = await api('compte.verifier', code)
      toast(t('compte.active'))
      setEtat(next)
      // L'enregistrement demandé reprend là où il s'était arrêté.
      await window.sargo.window.openLauncher()
    })
  }

  const renvoyer = () =>
    run(async () => {
      // Après une relance, les champs ne sont plus en mémoire : le processus principal
      // renvoie avec la demande conservée dans le profil.
      setEtat(await api('compte.renvoyer'))
      toast(t('compte.codeEnvoye'))
    })

  const modifier = () =>
    run(async () => {
      setEtat(await api('compte.annulerDemande'))
      setCode('')
    })

  if (!etat) {
    return (
      <main className={s.page}>
        {error && (
          <p role="alert" className={s.error}>
            {error}
          </p>
        )}
      </main>
    )
  }

  // Les vidéos déjà enregistrées restent consultables sans compte.
  const versBibliotheque = (
    <Button variant="ghost" size="sm" onClick={() => navigate(routes.bibliotheque)}>
      {t('principal.menuBibliotheque')}
    </Button>
  )

  return (
    <main className={s.page}>
      {etat.enAttente ? (
        <form className={s.card} onSubmit={onCode} noValidate>
          <header className={s.head}>
            <h1 className={s.title}>{t('compte.codeTitre')}</h1>
            <p className={s.description}>
              {t('compte.codeDescription', { email: etat.enAttente })}
            </p>
          </header>
          <Field
            label={t('compte.code')}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            size="lg"
            className={s.code}
            autoFocus
            required
          />
          {error && (
            <p role="alert" className={s.error}>
              {error}
            </p>
          )}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            block
            disabled={busy || code.length !== 6}
          >
            {t('compte.activer')}
          </Button>
          <div className={s.links}>
            <Button variant="ghost" size="sm" onClick={renvoyer} disabled={busy}>
              {t('compte.renvoyer')}
            </Button>
            <Button variant="ghost" size="sm" onClick={modifier} disabled={busy}>
              {t('compte.modifier')}
            </Button>
            {versBibliotheque}
          </div>
        </form>
      ) : (
        <form className={s.card} onSubmit={onInscription} noValidate>
          <header className={s.head}>
            <h1 className={s.title}>{t('compte.titre')}</h1>
            <p className={s.description}>{t('compte.description')}</p>
          </header>
          <Field
            label={t('compte.email')}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            spellCheck={false}
            autoFocus
            required
          />
          <Field
            label={t('compte.nom')}
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            autoComplete="name"
            maxLength={120}
            required
          />
          <Seg
            label={t('compte.profil')}
            value={profil}
            onChange={setProfil}
            className={s.seg}
            options={[
              { value: 'entreprise', label: t('compte.profilEntreprise') },
              { value: 'personnel', label: t('compte.profilPersonnel') },
            ]}
          />
          {profil === 'entreprise' && (
            <Field
              label={t('compte.entreprise')}
              value={entreprise}
              onChange={(e) => setEntreprise(e.target.value)}
              autoComplete="organization"
              maxLength={160}
              required
            />
          )}
          <div className={s.consent}>
            <Switch
              checked={consentement}
              onCheckedChange={setConsentement}
              labelledBy={consentId}
            />
            <span id={consentId}>{t('compte.consentement')}</span>
          </div>
          {error && (
            <p role="alert" className={s.error}>
              {error}
            </p>
          )}
          <Button type="submit" variant="primary" size="lg" block disabled={busy}>
            {t('compte.recevoirCode')}
          </Button>
          <p className={s.note}>{t('compte.confidentialite')}</p>
          <div className={s.links}>{versBibliotheque}</div>
        </form>
      )}
    </main>
  )
}
