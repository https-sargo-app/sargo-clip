import { Button, Field } from '@sargo/ui'
import { useState, type FormEvent } from 'react'
import { api, errorMessage } from '../../api'
import s from './Connexion.module.css'

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

/**
 * Écran 14 — connexion et création de compte (e-mail + mot de passe, décision du
 * 2 déc. 2026 ; Google, Microsoft et SSO viendront plus tard).
 */
export function Connexion() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [tried, setTried] = useState(false)
  const [pending, setPending] = useState(false)
  const [done, setDone] = useState(false)
  const [failure, setFailure] = useState<string | null>(null)

  const signup = mode === 'signup'
  const emailOk = EMAIL_RE.test(email.trim())
  const pwOk = signup ? pw.length >= 8 : pw.length > 0
  const namesOk = !signup || (firstName.trim() !== '' && lastName.trim() !== '')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    setFailure(null)
    if (!emailOk || !pwOk || !namesOk || pending) return
    setPending(true)
    try {
      if (signup) await api('auth.register', { firstName, lastName, email, password: pw })
      else await api('auth.login', { email, password: pw })
      // La redirection vers la bibliothèque suit le changement de session.
      setDone(true)
    } catch (err) {
      setFailure(errorMessage(err))
    } finally {
      setPending(false)
    }
  }

  const swap = () => {
    setMode(signup ? 'login' : 'signup')
    setTried(false)
    setDone(false)
    setFailure(null)
  }

  return (
    <div className={s.page}>
      <header className={s.header}>
        <span className={s.brand}>
          <span className={s.logo} aria-hidden="true" />
          Sargo Clip
        </span>
        <Button variant="secondary" size="sm" shape="pill" onClick={swap}>
          {signup ? 'J’ai déjà un compte' : 'Créer un compte'}
        </Button>
      </header>
      <main className={s.main}>
        <div className={s.column}>
          <div className={s.intro}>
            <h1 className={s.title}>{signup ? 'Créer votre compte' : 'Connexion à Sargo Clip'}</h1>
            <p className={s.subtitle}>
              {signup
                ? 'Gratuit. Votre espace d’équipe est prêt en une minute.'
                : 'Retrouvez vos vidéos, vos espaces et vos captures.'}
            </p>
          </div>
          <form className={s.form} onSubmit={submit} noValidate>
            {signup && (
              <div className={s.names}>
                <Field
                  label="Prénom"
                  name="prenom"
                  autoComplete="given-name"
                  size="lg"
                  shape="pill"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  error={tried && !firstName.trim() ? 'Saisissez votre prénom.' : undefined}
                />
                <Field
                  label="Nom"
                  name="nom"
                  autoComplete="family-name"
                  size="lg"
                  shape="pill"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  error={tried && !lastName.trim() ? 'Saisissez votre nom.' : undefined}
                />
              </div>
            )}
            <Field
              label="E-mail professionnel"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="prenom@entreprise.fr"
              size="lg"
              shape="pill"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setDone(false)
              }}
              error={tried && !emailOk ? 'Saisissez une adresse e-mail valide.' : undefined}
            />
            <Field
              label="Mot de passe"
              name="password"
              type={show ? 'text' : 'password'}
              autoComplete={signup ? 'new-password' : 'current-password'}
              size="lg"
              shape="pill"
              value={pw}
              onChange={(e) => {
                setPw(e.target.value)
                setDone(false)
              }}
              end={
                <Button
                  variant="ghost"
                  size="sm"
                  shape="pill"
                  aria-pressed={show}
                  onClick={() => setShow(!show)}
                >
                  {show ? 'Masquer' : 'Afficher'}
                </Button>
              }
              error={
                tried && !pwOk
                  ? signup
                    ? 'Au moins 8 caractères.'
                    : 'Saisissez votre mot de passe.'
                  : undefined
              }
            />
            <Button
              type="submit"
              variant="primary"
              shape="pill"
              block
              className={s.submit}
              disabled={pending}
            >
              {signup ? 'Créer mon compte' : 'Se connecter'}
            </Button>
            {failure && (
              <div role="alert" className={s.failure}>
                {failure}
              </div>
            )}
            {done && (
              <div role="status" className={s.done}>
                <span className={s.dot} aria-hidden="true" />
                {signup
                  ? 'Compte créé — ouverture de votre bibliothèque…'
                  : 'Connecté — ouverture de votre bibliothèque…'}
              </div>
            )}
          </form>
          <p className={s.legal}>
            En continuant, vous acceptez les conditions d’utilisation et la politique de
            confidentialité de Sargo Digital.
          </p>
        </div>
      </main>
      <footer className={s.footer}>Sargo Clip · Développé par Sargo Digital</footer>
    </div>
  )
}
