import {
  Button,
  IconCopy,
  IconDownload,
  IconFolder,
  IconTrash,
  IconUndo,
  KbdCombo,
} from '@sargo/ui'
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { useParams } from 'react-router-dom'
import {
  boxFrom,
  CAPTURE_COLORS,
  MIN_SHAPE_PX,
  moveAnnotation,
  nextNumber,
  type Annotation,
  type CaptureDto,
  type Tool,
} from '../../../../shared/capture'
import { t, type Key } from '../../../../shared/i18n'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { AnnotationSvg } from './AnnotationSvg'
import { renderCapturePng } from './exportPng'
import s from './CaptureEditor.module.css'

/** Icônes des outils (Capture.dc.html). */
const TOOL_ICONS: Record<Tool, string> = {
  select: 'M5 3l14 8-6 2-2 6z',
  arrow: 'M5 19 19 5M10 5h9v9',
  rect: 'M4 6h16v12H4z',
  text: 'M5 6V4h14v2M12 4v16M9 20h6',
  num: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM11 9l2-1v8',
  blur: 'M4 12h2M9 12h2M14 12h2M19 12h1M6 7h2M11 7h2M16 7h2M6 17h2M11 17h2M16 17h2',
  mark: 'M4 20h16M7 16l9-9 3 3-9 9H7z',
}
const TOOLS: Tool[] = ['select', 'arrow', 'rect', 'text', 'num', 'blur', 'mark']
/** Libellés des outils (clés du catalogue, traduites au rendu). */
const TOOL_LABELS: Record<Tool, Key> = {
  select: 'capture.outilSelection',
  arrow: 'capture.outilFleche',
  rect: 'capture.outilCadre',
  text: 'capture.outilTexte',
  num: 'capture.outilNumero',
  blur: 'capture.outilFlou',
  mark: 'capture.outilSurligner',
}
/** Nom accessible des pastilles de couleur, selon `CAPTURE_COLORS[].name`. */
const COLOR_LABELS: Record<(typeof CAPTURE_COLORS)[number]['name'], Key> = {
  rouge: 'capture.couleurRouge',
  bleu: 'capture.couleurBleu',
  jaune: 'capture.couleurJaune',
  noir: 'capture.couleurNoir',
}
const SAVE_DELAY_MS = 500
/** Largeur des aperçus de la bibliothèque. */
const PREVIEW_WIDTH = 640

interface History {
  past: Annotation[][]
  present: Annotation[]
  future: Annotation[][]
}
type Drag =
  | {
      type: 'draw'
      tool: 'arrow' | 'rect' | 'blur' | 'mark'
      x1: number
      y1: number
      x2: number
      y2: number
    }
  | { type: 'move'; id: string; x: number; y: number; origin: Annotation; base: Annotation[] }

const newAnnotationId = () => Math.random().toString(36).slice(2, 10)

/** Texte de la liste « Annotations » (titre et précision), dans la langue de l'interface. */
function describeAnnotation(a: Annotation): { title: string; detail: string } {
  switch (a.kind) {
    case 'arrow':
      return { title: t('capture.annotFleche'), detail: t('capture.annotFlecheDetail') }
    case 'rect':
      return { title: t('capture.annotCadre'), detail: t('capture.annotCadreDetail') }
    case 'mark':
      return { title: t('capture.annotSurlignage'), detail: t('capture.annotSurlignageDetail') }
    case 'blur':
      return {
        title: t('capture.annotZoneMasquee'),
        detail: t('capture.annotZoneMasqueeDetail'),
      }
    case 'text':
      return {
        title: a.text.trim() || t('capture.annotTexteVide'),
        detail: t('capture.annotTexteDetail'),
      }
    case 'num':
      return { title: t('capture.annotNumero', { n: a.n }), detail: t('capture.annotNumeroDetail') }
  }
}

function ToolIcon({ tool, size = 18 }: { tool: Tool; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={TOOL_ICONS[tool]} />
    </svg>
  )
}

/** Écran 13 — éditeur de capture d'écran (flèche, cadre, texte, numéro, flou, surligneur). */
export function CaptureEditor() {
  const { id = '' } = useParams()
  const capture = useAsync(() => api('captures.get', id), [id])
  const dto = capture.data
  if (capture.error && !dto)
    return (
      <div className={s.error} role="alert">
        {capture.error} <a href={`#${routes.bibliotheque}?onglet=captures`}>{t('capture.retourCaptures')}</a>
      </div>
    )
  if (!dto) return null
  return <Editor key={dto.id} dto={dto} />
}

function Editor({ dto }: { dto: CaptureDto }) {
  const [tool, setTool] = useState<Tool>('arrow')
  const [color, setColor] = useState<string>(CAPTURE_COLORS[0].hex)
  const [hist, setHist] = useState<History>({ past: [], present: dto.annotations, future: [] })
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [saving, setSaving] = useState(false)
  const [presenting, setPresenting] = useState(false)
  const [dirty, setDirty] = useState(0)
  const annotations = hist.present

  const commit = (next: Annotation[], base: Annotation[] = annotations) => {
    setHist((h) => ({ past: [...h.past, base], present: next, future: [] }))
    setDirty((n) => n + 1)
    setSaving(true)
  }
  const undo = () => {
    if (!hist.past.length) return
    setHist((h) => ({
      past: h.past.slice(0, -1),
      present: h.past.at(-1)!,
      future: [h.present, ...h.future],
    }))
    setDirty((n) => n + 1)
    setSaving(true)
  }
  const redo = () => {
    if (!hist.future.length) return
    setHist((h) => ({
      past: [...h.past, h.present],
      present: h.future[0]!,
      future: h.future.slice(1),
    }))
    setDirty((n) => n + 1)
    setSaving(true)
  }
  const remove = (aid: string) => {
    commit(annotations.filter((a) => a.id !== aid))
    if (selectedId === aid) setSelectedId(null)
  }
  const update = (aid: string, patch: Partial<Annotation>, base = annotations) =>
    base.map((a) => (a.id === aid ? ({ ...a, ...patch } as Annotation) : a))

  // Enregistrement automatique (annotations + aperçu annoté pour la bibliothèque).
  useEffect(() => {
    if (!dirty) return
    let alive = true
    const timer = setTimeout(() => {
      void (async () => {
        try {
          const preview = await renderCapturePng(dto, annotations, {
            maxWidth: PREVIEW_WIDTH,
          }).catch(() => undefined)
          await api('captures.save', dto.id, { annotations, preview })
        } catch (err) {
          toast(errorMessage(err))
        } finally {
          if (alive) setSaving(false)
        }
      })()
    }, SAVE_DELAY_MS)
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [dirty, annotations, dto])

  // Raccourcis : annuler / rétablir, supprimer l'annotation choisie, quitter le plein écran.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && /^(INPUT|TEXTAREA)$/.test(target.tagName)) return
      const mod = window.sargo?.platform === 'darwin' ? e.metaKey : e.ctrlKey
      if (e.key === 'Escape' && presenting) {
        e.preventDefault()
        setPresenting(false)
        void window.sargo.window.setFullScreen(false)
      } else if (mod && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        if (e.shiftKey) redo()
        else undo()
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        e.preventDefault()
        remove(selectedId)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  /** Position du pointeur en pixels de l'image. */
  const point = (e: ReactPointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return {
      x: ((e.clientX - r.left) * dto.width) / r.width,
      y: ((e.clientY - r.top) * dto.height) / r.height,
      /** Pixels de l'image par pixel d'écran. */
      scale: dto.width / r.width,
    }
  }

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 || editingId) return
    const p = point(e)
    const hit = (e.target as Element).closest('[data-annotation]')?.getAttribute('data-annotation')
    if (tool === 'select') {
      setSelectedId(hit ?? null)
      const origin = annotations.find((a) => a.id === hit)
      if (origin) {
        e.currentTarget.setPointerCapture(e.pointerId)
        setDrag({ type: 'move', id: origin.id, x: p.x, y: p.y, origin, base: annotations })
      }
      return
    }
    if (tool === 'text') {
      const a: Annotation = { id: newAnnotationId(), kind: 'text', color, x: p.x, y: p.y, text: '' }
      commit([...annotations, a])
      setSelectedId(a.id)
      setEditingId(a.id)
      return
    }
    if (tool === 'num') {
      const a: Annotation = {
        id: newAnnotationId(),
        kind: 'num',
        color,
        x: p.x,
        y: p.y,
        n: nextNumber(annotations),
      }
      commit([...annotations, a])
      setSelectedId(a.id)
      return
    }
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag({ type: 'draw', tool, x1: p.x, y1: p.y, x2: p.x, y2: p.y })
  }

  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!drag) return
    const p = point(e)
    if (drag.type === 'draw') setDrag({ ...drag, x2: p.x, y2: p.y })
    else {
      const moved = moveAnnotation(drag.origin, p.x - drag.x, p.y - drag.y)
      setHist((h) => ({ ...h, present: h.present.map((a) => (a.id === drag.id ? moved : a)) }))
    }
  }

  const onPointerUp = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (!drag) return
    const p = point(e)
    setDrag(null)
    if (drag.type === 'move') {
      if (Math.hypot(p.x - drag.x, p.y - drag.y) / p.scale >= 1) commit(annotations, drag.base)
      return
    }
    const size = Math.hypot(drag.x2 - drag.x1, drag.y2 - drag.y1) / p.scale
    if (size < MIN_SHAPE_PX) return
    const a: Annotation =
      drag.tool === 'arrow'
        ? {
            id: newAnnotationId(),
            kind: 'arrow',
            color,
            x1: drag.x1,
            y1: drag.y1,
            x2: drag.x2,
            y2: drag.y2,
          }
        : {
            id: newAnnotationId(),
            kind: drag.tool,
            color,
            ...boxFrom(drag.x1, drag.y1, drag.x2, drag.y2),
          }
    commit([...annotations, a])
    setSelectedId(a.id)
  }

  // Forme en cours de tracé, affichée avec les annotations.
  const shown: Annotation[] =
    drag?.type === 'draw'
      ? [
          ...annotations,
          drag.tool === 'arrow'
            ? {
                id: 'brouillon',
                kind: 'arrow',
                color,
                x1: drag.x1,
                y1: drag.y1,
                x2: drag.x2,
                y2: drag.y2,
              }
            : {
                id: 'brouillon',
                kind: drag.tool,
                color,
                ...boxFrom(drag.x1, drag.y1, drag.x2, drag.y2),
              },
        ]
      : annotations

  const editing = annotations.find((a) => a.id === editingId)
  const finishText = (value: string) => {
    if (!editing || editing.kind !== 'text') return
    setEditingId(null)
    const text = value.trim()
    // Le texte vide est retiré ; l'ajout et la saisie ne font qu'une étape d'annulation.
    const next = text
      ? update(editing.id, { text } as Partial<Annotation>)
      : annotations.filter((a) => a.id !== editing.id)
    // Texte vide : l'ajout est retiré, sans étape d'annulation.
    setHist((h) =>
      text ? { ...h, present: next } : { ...h, past: h.past.slice(0, -1), present: next },
    )
    setDirty((n) => n + 1)
    setSaving(true)
  }

  const pickColor = (hex: string) => {
    setColor(hex)
    const sel = annotations.find((a) => a.id === selectedId)
    if (sel && sel.kind !== 'blur' && sel.color !== hex) commit(update(sel.id, { color: hex }))
  }

  const copyImage = async () => {
    try {
      await window.sargo.shot.copyImage(await renderCapturePng(dto, annotations, { branded: true }))
      toast(t('capture.imageCopiee'))
    } catch (err) {
      toast(errorMessage(err))
    }
  }
  const download = async () => {
    try {
      const res = await window.sargo.shot.exportPng(
        dto.id,
        await renderCapturePng(dto, annotations, { branded: true }),
      )
      if (res.ok) toast(t('capture.imageTelechargee'))
      else if (res.reason === 'failed') toast(res.message ?? t('capture.telechargementEchoue'))
    } catch (err) {
      toast(errorMessage(err))
    }
  }
  const present = async () => {
    setSelectedId(null)
    setPresenting(true)
    await window.sargo.window.setFullScreen(true)
    await window.sargo.window.openLauncher()
  }
  const stopPresenting = () => {
    setPresenting(false)
    void window.sargo.window.setFullScreen(false)
  }

  const count = annotations.length
  const svgProps = {
    width: dto.width,
    height: dto.height,
    href: dto.imageUrl,
    annotations: shown,
    className: s.svg,
  }

  if (presenting)
    return (
      <div className={s.present}>
        <AnnotationSvg {...svgProps} />
        <div className={s.presentHint}>
          {t('capture.echapRevenir')}
          <Button size="sm" shape="pill" variant="ghost" onClick={stopPresenting}>
            {t('capture.quitter')}
          </Button>
        </div>
      </div>
    )

  return (
    <div className={s.page}>
      <header className={s.header}>
        <a
          href={`#${routes.bibliotheque}?onglet=captures`}
          className={s.home}
          aria-label={t('capture.retourBibliotheque')}
        />
        <div className={s.titles}>
          <h1 className={s.h1}>{dto.title}</h1>
          <span className={`${s.meta} sc-num`} role="status">
            <span className={s.dot} data-saving={saving} aria-hidden="true" />
            {saving ? t('capture.enregistrementEnCours') : t('capture.enregistree')} · {dto.width} ×{' '}
            {dto.height} · {t('capture.nbAnnotations', { count })}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconOnly
          aria-label={t('capture.annuler')}
          disabled={!hist.past.length}
          onClick={undo}
        >
          <IconUndo size={16} />
        </Button>
        <Button size="sm" className={s.headBtn} onClick={() => void api('captures.reveal', dto.id)}>
          <IconFolder size={14} />
          {t('capture.afficherDossier')}
        </Button>
        <Button size="sm" className={s.headBtn} onClick={() => void download()}>
          <IconDownload size={14} />
          {t('capture.telechargerPng')}
        </Button>
        <Button variant="primary" size="sm" className={s.headBtn} onClick={() => void copyImage()}>
          <IconCopy size={14} />
          {t('capture.copierImage')}
        </Button>
      </header>

      <div className={s.body}>
        <div
          role="toolbar"
          aria-label={t('capture.outilsAnnotation')}
          aria-orientation="vertical"
          className={s.toolbar}
        >
          {TOOLS.map((k) => (
            <button
              key={k}
              type="button"
              className={s.tool}
              aria-pressed={tool === k}
              onClick={() => {
                setTool(k)
                if (k !== 'select') setSelectedId(null)
              }}
            >
              <ToolIcon tool={k} />
              {t(TOOL_LABELS[k])}
            </button>
          ))}
          <hr className={s.sep} />
          {CAPTURE_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              className={s.swatch}
              aria-label={t(COLOR_LABELS[c.name])}
              aria-pressed={color === c.hex}
              style={{ background: c.hex, ['--swatch' as string]: c.hex }}
              onClick={() => pickColor(c.hex)}
            />
          ))}
        </div>

        <div className={s.stage}>
          <div
            className={s.sheet}
            style={{ width: dto.width }}
            // Un clic sur l'image ne retire pas le focus du champ de texte qu'il vient d'ouvrir.
            onMouseDown={(e) => {
              if ((e.target as Element).tagName !== 'TEXTAREA') e.preventDefault()
            }}
          >
            <AnnotationSvg
              {...svgProps}
              selectedId={selectedId}
              editingId={editingId}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              tool={tool}
            />
            {editing?.kind === 'text' && (
              <TextField
                key={editing.id}
                annotation={editing}
                width={dto.width}
                height={dto.height}
                onDone={finishText}
              />
            )}
          </div>
        </div>

        <aside className={s.aside}>
          <span className={s.asideTitle} id="h-annotations">
            {t('capture.annotations')}
          </span>
          {count === 0 ? (
            <p className={s.empty}>{t('capture.aucuneAnnotation')}</p>
          ) : (
            <ul className={s.list} aria-labelledby="h-annotations">
              {annotations.map((a) => {
                const { title, detail } = describeAnnotation(a)
                return (
                  <li key={a.id} className={s.item} data-selected={a.id === selectedId}>
                    <button
                      type="button"
                      className={s.itemMain}
                      aria-pressed={a.id === selectedId}
                      onClick={() => {
                        setTool('select')
                        setSelectedId(a.id)
                      }}
                    >
                      {a.kind === 'num' ? (
                        <span className={`${s.badge} sc-num`} style={{ background: a.color }}>
                          {a.n}
                        </span>
                      ) : (
                        <span className={s.badge} data-shape="tile">
                          <ToolIcon tool={a.kind} size={14} />
                        </span>
                      )}
                      <span className={s.itemText}>
                        <span className={s.itemTitle}>{title}</span>
                        <span className={s.itemDetail}>{detail}</span>
                      </span>
                    </button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconOnly
                      className={s.itemDelete}
                      aria-label={t('capture.supprimerAnnotation', { title })}
                      onClick={() => remove(a.id)}
                    >
                      <IconTrash size={14} />
                    </Button>
                  </li>
                )
              })}
            </ul>
          )}
          <hr className={s.divider} />
          <span className={s.asideTitle}>{t('capture.transformerVideo')}</span>
          <p className={s.lead}>{t('capture.transformerVideoTexte')}</p>
          <Button style={{ alignSelf: 'flex-start' }} onClick={() => void present()}>
            <span className={s.recDot} aria-hidden="true" />
            {t('capture.commenterVideo')}
          </Button>
          <button type="button" className={s.newShot} onClick={() => void window.sargo.shot.take()}>
            {t('capture.nouvelleCapture')}
            <KbdCombo keys={window.sargo?.shortcuts.capture.keys ?? []} />
          </button>
        </aside>
      </div>
    </div>
  )
}

/** Saisie d'un texte posé sur l'image (Entrée valide, Maj+Entrée : nouvelle ligne). */
function TextField({
  annotation,
  width,
  height,
  onDone,
}: {
  annotation: Extract<Annotation, { kind: 'text' }>
  width: number
  height: number
  onDone: (text: string) => void
}) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const done = useRef(false)
  useEffect(() => {
    ref.current?.focus()
  }, [])
  const finish = (value: string) => {
    if (done.current) return
    done.current = true
    onDone(value)
  }
  const onKeyDown = (e: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Escape') {
      e.preventDefault()
      finish(e.currentTarget.value)
    }
  }
  return (
    <textarea
      ref={ref}
      className={s.textInput}
      aria-label={t('capture.texteAnnotation')}
      placeholder={t('capture.votreTexte')}
      defaultValue={annotation.text}
      rows={1}
      style={{
        left: `${(annotation.x / width) * 100}%`,
        top: `${(annotation.y / height) * 100}%`,
        background: annotation.color,
      }}
      onKeyDown={onKeyDown}
      onBlur={(e) => finish(e.currentTarget.value)}
    />
  )
}
