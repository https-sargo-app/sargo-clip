import {
  Badge,
  Button,
  Chip,
  IconChevronRight,
  IconClose,
  IconFolder,
  IconSearch,
  Kbd,
  Pill,
} from '@sargo/ui'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { create } from 'zustand'
import type { SearchResults, VideoHit } from '../../../shared/api-ops'
import { listFormat, t, upperText } from '../../../shared/i18n'
import type { FolderDto } from '../../../shared/library'
import { formatDuration } from '../../../shared/recorder'
import { api } from '../api'
import { timeAgo } from '../format'
import { routes } from '../routes'
import { clock } from '../screens/editeur/useVideoClock'
import s from './SearchDialog.module.css'

/** Ouverture de la recherche globale (⌘K / Ctrl+K, champ de l'en-tête). */
export const useSearchDialog = create<{ open: boolean }>(() => ({ open: false }))
export const openSearch = () => useSearchDialog.setState({ open: true })
const closeSearch = () => useSearchDialog.setState({ open: false })

export const isMac = () => window.sargo?.platform === 'darwin'
/** Touche de commande, en identifiant de touche (KbdCombo en donne le nom lu dans la langue). */
export const modKey = () => (isMac() ? '⌘' : 'Ctrl')

/** Raccourci ⌘K / Ctrl+K et dialogue de recherche, pour les écrans de la fenêtre principale. */
export function GlobalSearch() {
  const open = useSearchDialog((st) => st.open)
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (isMac() ? e.metaKey : e.ctrlKey) && !e.altKey) {
        e.preventDefault()
        useSearchDialog.setState((st) => ({ open: !st.open }))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return open ? <SearchDialog /> : null
}

type Filter = 'all' | 'videos' | 'folders'
type Item = { kind: 'video'; hit: VideoHit } | { kind: 'folder'; folder: FolderDto }

const EMPTY: SearchResults = { videos: [], folders: [] }
const DEBOUNCE_MS = 120

/** Où la recherche a trouvé la vidéo : « Titre et transcription », « Tag », « Chapitre »… */
function whereLabel(hit: VideoHit): string {
  const parts = [
    hit.inTitle && t('recherche.trouveTitre'),
    hit.tags.length > 0 && t('recherche.trouveTag'),
    hit.chapter && t('recherche.trouveChapitre'),
    hit.lines.length > 0 && t('recherche.trouveTranscription'),
  ].filter((p): p is string => !!p)
  const text = listFormat(parts)
  return upperText(text.charAt(0)) + text.slice(1)
}

function itemHref(item: Item, atMoment: boolean): string {
  if (item.kind === 'folder') return `#${routes.bibliotheque}?dossier=${item.folder.id}`
  const line = item.hit.lines[0] ?? item.hit.chapter
  return `#${routes.video(item.hit.video.id)}${atMoment && line ? `?t=${line.start}` : ''}`
}

/** Écran 10 — recherche globale (Main.dc.html des écrans complémentaires). */
function SearchDialog() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [results, setResults] = useState<{ q: string; data: SearchResults }>({
    q: '',
    data: EMPTY,
  })
  const [recent, setRecent] = useState<VideoHit[]>([])
  const [active, setActive] = useState(0)
  const panel = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const listId = useId()

  // Focus dans le champ, rendu à l'élément d'origine en fermant.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    input.current?.focus()
    return () => previous?.focus?.()
  }, [])

  useEffect(() => {
    let alive = true
    void api('videos.recent', 5)
      .then(
        (vs) =>
          alive &&
          setRecent(
            vs.map((video) => ({ video, inTitle: false, lines: [], tags: [], chapter: null })),
          ),
      )
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    const q = query.trim()
    if (!q) return
    let alive = true
    const timer = setTimeout(() => {
      void api('search.query', q)
        .then((data) => {
          if (!alive) return
          setResults({ q, data })
          setActive(0)
        })
        .catch(() => undefined)
    }, DEBOUNCE_MS)
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [query])

  const q = query.trim()
  const data = q && results.q === q ? results.data : EMPTY
  const searching = q && results.q !== q
  const showVideos = filter !== 'folders'
  const showFolders = filter !== 'videos'
  const videos = q ? data.videos : recent
  const items: Item[] = [
    ...(showVideos ? videos.map((hit) => ({ kind: 'video' as const, hit })) : []),
    ...(showFolders && q
      ? data.folders.map((folder) => ({ kind: 'folder' as const, folder }))
      : []),
  ]
  const current = Math.min(active, Math.max(0, items.length - 1))
  const counts: Record<Filter, number> = {
    all: data.videos.length + data.folders.length,
    videos: data.videos.length,
    folders: data.folders.length,
  }

  const go = (item: Item, atMoment: boolean) => {
    closeSearch()
    navigate(itemHref(item, atMoment).slice(1))
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      closeSearch()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!items.length) return
      e.preventDefault()
      const n = items.length
      setActive((current + (e.key === 'ArrowDown' ? 1 : n - 1)) % n)
    } else if (e.key === 'Enter' && e.target === input.current) {
      const item = items[current]
      if (!item) return
      e.preventDefault()
      go(item, isMac() ? e.metaKey : e.ctrlKey)
    } else if (e.key === 'Tab' && panel.current) {
      const nodes = Array.from(
        panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input'),
      )
      const first = nodes[0]
      const last = nodes.at(-1)
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }
  }

  // L'élément actif reste visible.
  useEffect(() => {
    document.getElementById(`${listId}-${current}`)?.scrollIntoView({ block: 'nearest' })
  }, [current, listId])

  const videoCount = showVideos ? videos.length : 0
  const optionProps = (item: Item, i: number) => {
    return {
      id: `${listId}-${i}`,
      role: 'option',
      'aria-selected': i === current,
      href: itemHref(item, false),
      className: s.row,
      tabIndex: -1,
      onMouseMove: () => i !== current && setActive(i),
      onClick: (ev: React.MouseEvent) => {
        ev.preventDefault()
        go(item, isMac() ? ev.metaKey : ev.ctrlKey)
      },
    }
  }

  return createPortal(
    <div className={s.layer} onKeyDown={onKeyDown}>
      <div className={s.scrim} onClick={closeSearch} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t('recherche.rechercher')}
        className={s.panel}
      >
        <div className={s.top}>
          <label className={s.field}>
            <IconSearch size={16} />
            <span className="sc-sr">{t('recherche.rechercher')}</span>
            <input
              ref={input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('recherche.placeholder')}
              role="combobox"
              aria-expanded={items.length > 0}
              aria-controls={listId}
              aria-activedescendant={items.length ? `${listId}-${current}` : undefined}
              aria-autocomplete="list"
            />
            {query && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setQuery('')
                  input.current?.focus()
                }}
              >
                {t('recherche.effacer')}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              aria-label={t('recherche.fermer')}
              onClick={closeSearch}
            >
              <IconClose size={16} />
            </Button>
          </label>
          {q && (
            <div className={s.filters}>
              {(
                [
                  ['all', t('recherche.filtreTout')],
                  ['videos', t('recherche.filtreVideos')],
                  ['folders', t('recherche.filtreDossiers')],
                ] as const
              ).map(([value, label]) => (
                <Chip key={value} pressed={filter === value} onClick={() => setFilter(value)}>
                  {label}
                  <span className={`${s.chipCount} sc-num`}>{counts[value]}</span>
                </Chip>
              ))}
            </div>
          )}
        </div>

        <div className={s.results} id={listId} role="listbox" aria-label={t('recherche.resultats')}>
          {showVideos && videos.length > 0 && (
            <div role="group" aria-labelledby={`${listId}-v`}>
              <div id={`${listId}-v`} className={s.eyebrow}>
                {q ? t('recherche.videos') : t('recherche.recentes')}
              </div>
              {videos.map((hit, vi) => {
                const item: Item = { kind: 'video', hit }
                const line = hit.lines[0] ?? hit.chapter
                const v = hit.video
                return (
                  <a key={v.id} {...optionProps(item, vi)}>
                    <span className={s.thumb}>
                      {v.thumbnailUrl && <img src={v.thumbnailUrl} alt="" />}
                      <Badge className={`${s.dur} sc-num`}>{formatDuration(v.durationMs)}</Badge>
                    </span>
                    <span className={s.text}>
                      <span className={s.title}>{v.title}</span>
                      <span className={`${s.meta} sc-num`}>
                        {timeAgo(v.createdAt)} · {formatDuration(v.durationMs)}
                        {hit.tags.map((tag) => ` · #${tag}`).join('')}
                      </span>
                      {line && (
                        <span className={s.snippet}>
                          <Pill className={`${s.at} sc-num`}>{clock(line.start)}</Pill>
                          <span>
                            {line.text.slice(0, line.highlight[0])}
                            <mark className={s.hl}>
                              {line.text.slice(line.highlight[0], line.highlight[1])}
                            </mark>
                            {line.text.slice(line.highlight[1])}
                          </span>
                        </span>
                      )}
                    </span>
                    {q && (
                      <Pill className={s.where} data-spoken={hit.lines.length > 0}>
                        {whereLabel(hit)}
                      </Pill>
                    )}
                  </a>
                )
              })}
            </div>
          )}
          {showFolders && q && data.folders.length > 0 && (
            <div role="group" aria-labelledby={`${listId}-f`}>
              <div id={`${listId}-f`} className={s.eyebrow} data-next="true">
                {t('recherche.dossiers')}
              </div>
              {data.folders.map((folder, fi) => (
                <a key={folder.id} {...optionProps({ kind: 'folder', folder }, videoCount + fi)}>
                  <span className={s.folderTile}>
                    <IconFolder size={16} />
                  </span>
                  <span className={s.text}>
                    <span className={s.title}>{folder.name}</span>
                    <span className={`${s.meta} sc-num`}>
                      {t('recherche.dossierNbVideos', { count: folder.videoCount })}
                    </span>
                  </span>
                  <IconChevronRight size={16} />
                </a>
              ))}
            </div>
          )}
          {q && !searching && !items.length && (
            <div className={s.empty} role="status">
              <span className={s.emptyIcon}>
                <IconSearch size={22} />
              </span>
              <span className={s.emptyTitle}>{t('recherche.aucunResultat', { query: q })}</span>
              <span className={s.emptyText}>{t('recherche.aucunResultatAide')}</span>
            </div>
          )}
        </div>

        <div className={s.foot}>
          <span className={s.hint}>
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd>
            {t('recherche.naviguer')}
          </span>
          <span className={s.hint}>
            <Kbd>↵</Kbd>
            {t('recherche.ouvrir')}
          </span>
          <span className={s.hint}>
            <Kbd>{modKey()}</Kbd>
            <Kbd>↵</Kbd>
            {t('recherche.lireAuMoment')}
          </span>
          <span className={`${s.hint} ${s.right}`}>
            <Kbd>{t('ui.toucheEchap')}</Kbd>
            {t('recherche.fermerRaccourci')}
          </span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
