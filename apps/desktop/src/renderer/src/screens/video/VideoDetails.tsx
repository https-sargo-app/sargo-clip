import {
  Button,
  Chip,
  CloseButton,
  IconClose,
  IconCopy,
  IconPencil,
  IconPlus,
  IconTrash,
} from '@sargo/ui'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import {
  CHAPTER_MIN_GAP_MS,
  chapterAt,
  chaptersText,
  normalizeTag,
  sourceTimeAt,
  TAGS_MAX,
  type Chapter,
  type ShownChapter,
} from '../../../../shared/chapters'
import { t } from '../../../../shared/i18n'
import type { VideoDto } from '../../../../shared/library'
import type { Segment } from '../../../../shared/transcript'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { clock } from '../editeur/useVideoClock'
import s from './Video.module.css'

const save = (id: string, body: { chapters?: Chapter[]; tags?: string[] }) =>
  api('videos.update', id, body).then(refreshData, (err) => toast(errorMessage(err)))

/** Lot 8 — sous le lecteur (Video.dc.html) : chapitres et tags de la vidéo. */
export function VideoDetails({
  video: v,
  chapters,
  segments,
  timeMs,
  onSeek,
}: {
  video: VideoDto
  /** Chapitres placés dans la vidéo finale (montage appliqué). */
  chapters: ShownChapter[]
  segments: Segment[] | null
  timeMs: number
  onSeek: (ms: number) => void
}) {
  return (
    <section aria-labelledby="h-chapitres" className={s.details}>
      <Chapters video={v} chapters={chapters} segments={segments} timeMs={timeMs} onSeek={onSeek} />
      <Tags video={v} />
    </section>
  )
}

function Chapters({
  video: v,
  chapters,
  segments,
  timeMs,
  onSeek,
}: {
  video: VideoDto
  chapters: ShownChapter[]
  segments: Segment[] | null
  timeMs: number
  onSeek: (ms: number) => void
}) {
  const [editing, setEditing] = useState(false)
  const [focusId, setFocusId] = useState<string | null>(null)
  const current = chapterAt(chapters, timeMs)
  const hidden = v.chapters.length - chapters.length
  const at = clock(timeMs)

  const update = (fn: (list: Chapter[]) => Chapter[]) =>
    void save(v.id, { chapters: fn(v.chapters) })

  const add = () => {
    const at = segments ? sourceTimeAt(segments, timeMs) : null
    if (at === null) return
    if (v.chapters.some((c) => Math.abs(c.t - at) < CHAPTER_MIN_GAP_MS)) {
      toast(t('video.chapitreDejaIci'))
      return
    }
    const id = `c${Date.now().toString(36)}`
    update((list) => [...list, { id, t: at, title: t('video.chapitreN', { n: list.length + 1 }) }])
    setEditing(true)
    setFocusId(id)
  }

  const rename = (c: ShownChapter, title: string) => {
    const next = title.replace(/\s+/g, ' ').trim()
    if (next === c.title) return
    update((list) => list.map((x) => (x.id === c.id ? { ...x, title: next } : x)))
  }

  const copy = () =>
    void api('app.copyText', chaptersText(chapters)).then(
      () => toast(t('video.chapitresCopies')),
      () => toast(t('video.copieImpossible')),
    )

  return (
    <div className={s.chapters}>
      <div className={s.detailsHead}>
        <h2 id="h-chapitres" className={s.h2}>
          {t('video.chapitres')}
        </h2>
        <span className={s.spacer} />
        {chapters.length > 0 && (
          <Button variant="ghost" size="sm" shape="pill" onClick={copy}>
            <IconCopy size={14} />
            {t('video.copierChapitres')}
          </Button>
        )}
        {v.chapters.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            shape="pill"
            aria-pressed={editing}
            onClick={() => setEditing((on) => !on)}
          >
            <IconPencil size={14} />
            {t('video.modifier')}
          </Button>
        )}
        {editing && (
          <CloseButton label={t('video.terminerChapitres')} onClick={() => setEditing(false)} />
        )}
      </div>
      <div className={s.detailsHelp}>
        {v.chapters.length === 0
          ? t('video.aideSansChapitre', { keys: markerKeys() })
          : hidden > 0
            ? t('video.chapitresMasques', { count: hidden })
            : t('video.aideChapitres')}
      </div>
      {chapters.length > 0 && (
        <ol className={s.chapList}>
          {chapters.map((c) => {
            const time = clock(c.out)
            const cur = c.id === current?.id
            return (
              <li key={c.id} className={s.chapRow} aria-current={cur || undefined}>
                <button
                  type="button"
                  className={`${s.ts} sc-num`}
                  aria-label={t('video.allerAChapitre', {
                    time,
                    title: c.title || t('video.sansTitre'),
                  })}
                  onClick={() => onSeek(c.out)}
                >
                  {time}
                </button>
                {editing ? (
                  <>
                    <input
                      key={`${c.id}:${c.title}`}
                      ref={(el) => {
                        if (el && focusId === c.id) {
                          el.focus()
                          el.select()
                        }
                      }}
                      className={s.chapInput}
                      aria-label={t('video.titreChapitreA', { time })}
                      defaultValue={c.title}
                      maxLength={100}
                      onFocus={() => focusId === c.id && setFocusId(null)}
                      onBlur={(e) => rename(c, e.currentTarget.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') e.currentTarget.blur()
                        if (e.key === 'Escape') {
                          e.currentTarget.value = c.title
                          e.currentTarget.blur()
                        }
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconOnly
                      aria-label={t('video.supprimerChapitreA', { time })}
                      onClick={() => update((list) => list.filter((x) => x.id !== c.id))}
                    >
                      <IconTrash size={14} />
                    </Button>
                  </>
                ) : (
                  <span className={cur ? s.chapCur : s.chapLabel}>
                    {c.title || t('video.sansTitre')}
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      )}
      <Button
        variant="secondary"
        size="sm"
        shape="pill"
        className={s.detailsAdd}
        disabled={!segments}
        onClick={add}
      >
        <IconPlus size={14} />
        {t('video.ajouterChapitreA', { time: at })}
      </Button>
    </div>
  )
}

const markerKeys = () => (window.sargo?.platform === 'darwin' ? '⌥⇧M' : t('video.raccourciRepere'))

function Tags({ video: v }: { video: VideoDto }) {
  const [adding, setAdding] = useState(false)
  const listId = useId()
  const known = useAsync(() => (adding ? api('tags.list') : Promise.resolve([])), [adding])
  const suggestions = (known.data ?? []).filter((k) => !v.tags.includes(k.tag))
  // Dernière liste envoyée, tant que la vidéo n'a pas été rechargée : deux ajouts rapprochés partent
  // ainsi de la même base à jour (sinon le second écraserait le premier).
  const sent = useRef<{ from: string[]; tags: string[] } | null>(null)
  const inFlight = useRef(0)
  const current = () => {
    const last = sent.current
    return last && (inFlight.current > 0 || last.from === v.tags) ? last.tags : v.tags
  }
  const saveTags = (tags: string[]) => {
    sent.current = { from: v.tags, tags }
    inFlight.current += 1
    api('videos.update', v.id, { tags })
      .catch((err: unknown) => {
        sent.current = null
        toast(errorMessage(err))
      })
      .finally(() => {
        inFlight.current -= 1
        refreshData()
      })
  }

  const commit = (raw: string) => {
    setAdding(false)
    const tag = normalizeTag(raw)
    const tags = current()
    if (!tag || tags.includes(tag)) return
    saveTags([...tags, tag])
  }
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      commit(e.currentTarget.value)
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      setAdding(false)
    }
  }

  return (
    <div role="group" aria-label={t('video.tags')} className={s.tags}>
      {v.tags.map((tag) => (
        <span key={tag} className={s.tag}>
          <a
            className={s.tagLink}
            href={`#${routes.bibliotheque}?tag=${encodeURIComponent(tag)}`}
            aria-label={t('video.voirTag', { tag })}
          >
            #{tag}
          </a>
          <button
            type="button"
            className={s.tagRemove}
            aria-label={t('video.retirerTag', { tag })}
            onClick={() => saveTags(current().filter((other) => other !== tag))}
          >
            <IconClose size={12} strokeWidth={2} />
          </button>
        </span>
      ))}
      {adding ? (
        <>
          <input
            ref={(el) => el?.focus()}
            className={s.tagInput}
            aria-label={t('video.nouveauTag')}
            placeholder={t('video.nouveauTagExemple')}
            list={listId}
            maxLength={40}
            onKeyDown={onKey}
            onBlur={(e) => commit(e.currentTarget.value)}
          />
          <datalist id={listId}>
            {suggestions.map((k) => (
              <option key={k.tag} value={k.tag} />
            ))}
          </datalist>
          {/* Annule sans ajouter : pas de perte de focus avant le clic (sinon le tag serait ajouté). */}
          <CloseButton
            label={t('video.annulerNouveauTag')}
            className={s.tagCancel}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => setAdding(false)}
          />
        </>
      ) : (
        v.tags.length < TAGS_MAX && (
          <Chip size="sm" className={s.tagAdd} onClick={() => setAdding(true)}>
            {t('video.ajouterTag')}
          </Chip>
        )
      )}
    </div>
  )
}
