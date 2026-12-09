import './styles.css'
import { LEAD_ENDPOINT, SYSTEMS, type Os } from './config'
import { sendLead, validate, type Lead, type LeadField } from './lead'
import { detectOs } from './os'
import { setupLanguage } from './langue'
import { texte } from './textes'

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel)
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
]
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ——— Hero : chrono et voyant REC de la barre d’enregistrement ——— */
function startTimecode() {
  const pad = (n: number) => String(n).padStart(2, '0')
  const targets = $$('[data-timecode]')
  const dot = $('[data-blink]')
  let t = 42
  const tick = () => {
    const code = `${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`
    for (const el of targets) el.textContent = code
    if (dot) dot.style.opacity = t % 2 ? '0.25' : '1'
  }
  tick()
  if (reducedMotion) return
  setInterval(() => {
    t += 1
    tick()
  }, 1000)
}

/* ——— L'interface : onglets et mise à l'échelle de l'écran ——— */
function setupScreens() {
  const tabs = $$<HTMLButtonElement>('[role="tab"]')
  const title = $('[data-screen-title]')
  const select = (tab: HTMLButtonElement, focus = false) => {
    for (const t of tabs) {
      const on = t === tab
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      const panel = document.getElementById(t.getAttribute('aria-controls') ?? '')
      if (panel) panel.hidden = !on
    }
    if (title) title.textContent = tab.dataset['title'] ?? ''
    if (focus) tab.focus()
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab))
    tab.addEventListener('keydown', (e) => {
      // Onglets verticaux sur grand écran, horizontaux sur petit : les quatre flèches servent.
      const keys: Record<string, number> = {
        ArrowRight: i + 1,
        ArrowDown: i + 1,
        ArrowLeft: i - 1,
        ArrowUp: i - 1,
        Home: 0,
        End: tabs.length - 1,
      }
      const next = keys[e.key]
      if (next === undefined) return
      e.preventDefault()
      const target = tabs[(next + tabs.length) % tabs.length]
      if (target) select(target, true)
    })
  })

  // L'écran est dessiné à 1216 px (largeur de la maquette à 1440 px) puis réduit si besoin.
  const viewport = $('[data-viewport]')
  if (viewport) fitTo(viewport, 1216)
}

/** Réduit un visuel dessiné à `width` px à la largeur disponible (variable CSS --s). */
function fitTo(el: HTMLElement, width: number) {
  const fit = () => el.style.setProperty('--s', String(Math.min(1, el.clientWidth / width)))
  new ResizeObserver(fit).observe(el)
  fit()
}

/* ——— Visuels à l'échelle : hero, rangées, dossier (largeur de dessin dans --w) ——— */
function setupFits() {
  for (const el of $$('[data-fit]')) {
    const width = Number(getComputedStyle(el).getPropertyValue('--w'))
    if (width > 0) fitTo(el, width)
  }
}

/* ——— Questions et réponses : accordéon ——— */
function setupFaq() {
  const items = $$('.qa')
  for (const item of items) {
    const button = $<HTMLButtonElement>('button', item)
    const answer = $('.answer', item)
    if (!button || !answer) continue
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true'
      for (const other of items) {
        const b = $('button', other)
        const a = $('.answer', other)
        const on = other === item && open
        other.classList.toggle('open', on)
        b?.setAttribute('aria-expanded', String(on))
        if (a) a.hidden = !on
      }
    })
  }
}

/* ——— Téléchargement : choix du système, puis lien direct ou formulaire ——— */
function setupDownload() {
  const osButtons = $$<HTMLButtonElement>('button[data-os]')
  const alertBox = $('[data-form-alert]')
  let os: Os = detectOs(navigator) ?? 'windows'

  const renderOs = () => {
    const other: Os = os === 'windows' ? 'mac' : 'windows'
    for (const b of osButtons) b.setAttribute('aria-pressed', String(b.dataset['os'] === os))
    for (const el of $$('[data-os-label]')) el.textContent = SYSTEMS[os].label
    for (const el of $$('[data-other-label]')) el.textContent = SYSTEMS[other].label
    $<HTMLAnchorElement>('[data-download]')?.setAttribute('href', SYSTEMS[os].url)
    $<HTMLAnchorElement>('[data-other]')?.setAttribute('href', SYSTEMS[other].url)
  }
  const pick = (value: Os) => {
    os = value
    renderOs()
  }
  for (const b of osButtons) b.addEventListener('click', () => pick(b.dataset['os'] as Os))
  for (const a of $$<HTMLAnchorElement>('[data-pick-os]')) {
    a.addEventListener('click', () => pick(a.dataset['pickOs'] as Os))
  }
  renderOs()

  // Sans adresse d'envoi configurée, la page est construite sans formulaire : les liens
  // [data-download] et [data-other] mis à jour ci-dessus suffisent.
  const form = $<HTMLFormElement>('#formulaire')
  const done = $('[data-done]')
  if (!form || !done) return

  const fields: LeadField[] = ['prenom', 'nom', 'email', 'entreprise', 'telephone', 'consentement']
  const input = (name: LeadField) => form.elements.namedItem(name) as HTMLInputElement
  const read = (): Lead => ({
    prenom: input('prenom').value.trim(),
    nom: input('nom').value.trim(),
    email: input('email').value.trim(),
    entreprise: input('entreprise').value.trim(),
    telephone: input('telephone').value.trim(),
    consentement: input('consentement').checked,
    systeme: os,
  })
  const showErrors = (errors: Partial<Record<LeadField, string>>, only?: LeadField) => {
    for (const name of only ? [only] : fields) {
      const message = errors[name]
      const el = input(name)
      const err = document.getElementById(`e-${name}`)
      if (message) el.setAttribute('aria-invalid', 'true')
      else el.removeAttribute('aria-invalid')
      if (err) {
        err.textContent = message ?? ''
        err.hidden = !message
      }
    }
  }

  // Après une première tentative, chaque champ corrigé perd son erreur aussitôt.
  let tried = false
  form.addEventListener('input', (e) => {
    const name = (e.target as HTMLInputElement).name as LeadField
    if (!tried || !fields.includes(name)) return
    const errors = validate(read())
    showErrors(errors, name)
    if (alertBox && Object.keys(errors).length === 0) alertBox.textContent = ''
  })

  let busy = false
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (busy) return
    tried = true
    const lead = read()
    const errors = validate(lead)
    showErrors(errors)
    const invalid = fields.filter((f) => errors[f])
    if (invalid.length > 0) {
      if (alertBox) {
        alertBox.textContent =
          invalid.length === 1
            ? texte('unChampACorriger')
            : texte('champsACorriger', { count: invalid.length })
      }
      input(invalid[0] as LeadField).focus()
      return
    }
    if (alertBox) alertBox.textContent = ''

    busy = true
    const submit = $<HTMLButtonElement>('button[type="submit"]', form)
    submit?.setAttribute('aria-disabled', 'true')
    await sendLead(LEAD_ENDPOINT, lead)
    busy = false
    submit?.removeAttribute('aria-disabled')

    const titleEl = $('[data-done-title]', done)
    if (titleEl) titleEl.textContent = texte('merci', { prenom: lead.prenom })
    form.hidden = true
    done.hidden = false
    titleEl?.focus()
    window.location.assign(SYSTEMS[os].url)
  })

  $('[data-reset]', done)?.addEventListener('click', () => {
    done.hidden = true
    form.hidden = false
    input('prenom').focus()
  })
}

startTimecode()
setupFits()
setupScreens()
setupFaq()
setupDownload()
setupLanguage()
