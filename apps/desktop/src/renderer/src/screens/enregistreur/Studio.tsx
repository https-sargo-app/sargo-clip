import { Button } from '@sargo/ui'
import { useEffect, useMemo, useState, type PointerEvent } from 'react'
import { fillBackground } from '../../capture/backdropImages'
import { t } from '../../../../shared/i18n'
import type { PickableWindow } from '../../../../shared/ipc'
import { useSettings } from '../../settings/useSettings'
import s from './Studio.module.css'

/**
 * Lot Studio — fond de bureau : couvre l'écran sous toutes les fenêtres tant que la barre
 * est ouverte (on sait que l'on est dans Sargo Clip) et pendant l'enregistrement. Il ne
 * reçoit ni la souris ni le clavier ; en mode Écran, il est filmé avec le reste.
 */
export function StudioBackdrop() {
  const { settings } = useSettings()
  return (
    <main
      className={s.backdrop}
      style={{ background: fillBackground(settings.studio) }}
      aria-label={t('enregistreur.fondStudio')}
    />
  )
}

/** Fenêtre la plus en avant sous le point (liste dans l'ordre d'empilement). */
export function windowUnder(
  list: readonly PickableWindow[],
  x: number,
  y: number,
): PickableWindow | null {
  return (
    list.find(
      (w) =>
        x >= w.bounds.x &&
        y >= w.bounds.y &&
        x < w.bounds.x + w.bounds.width &&
        y < w.bounds.y + w.bounds.height,
    ) ?? null
  )
}

/**
 * Lot Studio — choix de la fenêtre à enregistrer : fenêtre transparente sur l'écran, qui
 * reste visible tel quel. La fenêtre sous le curseur est teintée et entourée, avec
 * « Choisir « … » » au centre ; un clic la choisit, Échap annule. Au clavier, Tab passe
 * d'une fenêtre à l'autre.
 */
export function WindowPick() {
  const api = window.sargo
  const [list, setList] = useState<PickableWindow[]>([])
  const [hover, setHover] = useState<PickableWindow | null>(null)

  useEffect(() => {
    void api.windowPick.list().then(setList)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') void api.windowPick.select(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api])

  // Cadres dans le repère de cette fenêtre (qui couvre un écran).
  const local = useMemo(
    () =>
      list.map((w) => ({
        ...w,
        bounds: {
          ...w.bounds,
          x: w.bounds.x - window.screenX,
          y: w.bounds.y - window.screenY,
        },
      })),
    [list],
  )

  const onMove = (e: PointerEvent) => setHover(windowUnder(local, e.clientX, e.clientY))
  const pick = (w: PickableWindow | null) => {
    if (w) void api.windowPick.select(w.id)
  }

  return (
    <main aria-labelledby="fenetres-titre" className={s.pick}>
      <h1 id="fenetres-titre" className="sc-sr">
        {t('enregistreur.choisirFenetre')}
      </h1>
      <div
        className={s.surface}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        onClick={() => pick(hover)}
        aria-hidden="true"
      >
        {hover && (
          <div
            className={s.target}
            style={{
              left: hover.bounds.x,
              top: hover.bounds.y,
              width: hover.bounds.width,
              height: hover.bounds.height,
            }}
          >
            <span className={s.label}>
              <span className={s.labelDot} />
              <span className={s.labelText}>
                {t('enregistreur.choisirFenetreNommee', { name: hover.label })}
              </span>
            </span>
          </div>
        )}
      </div>
      <ul className="sc-sr" aria-label={t('enregistreur.fenetresOuvertes')}>
        {local.map((w) => (
          <li key={w.id}>
            <button type="button" onFocus={() => setHover(w)} onClick={() => pick(w)}>
              {t('enregistreur.enregistrerFenetreNommee', { name: w.label })}
            </button>
          </li>
        ))}
      </ul>
      <div className={s.hint} role="status">
        {local.length === 0
          ? t('enregistreur.rechercheFenetres')
          : t('enregistreur.fenetreConsigne')}
        <Button
          size="sm"
          shape="pill"
          variant="ghost"
          className={s.hintBtn}
          onClick={() => void api.windowPick.select(null)}
        >
          {t('enregistreur.annuler')}
        </Button>
      </div>
    </main>
  )
}

/**
 * Fenêtre choisie (mode Fenêtre) : contour autour d'elle et son nom, jusqu'à
 * l'enregistrement. Ne reçoit pas la souris et n'apparaît pas dans la vidéo.
 */
export function WindowMark() {
  const api = window.sargo
  const [label, setLabel] = useState<string | null>(null)
  useEffect(() => {
    void api.windowPick.marked().then((w) => setLabel(w?.label ?? null))
  }, [api])
  return (
    <main aria-label={t('enregistreur.fenetreChoisie')} className={s.mark}>
      <div className={s.markFrame} />
      {label && (
        <p className={s.markLabel}>
          <span className={s.labelDot} />
          <span className={s.labelText}>{label}</span>
        </p>
      )}
    </main>
  )
}
