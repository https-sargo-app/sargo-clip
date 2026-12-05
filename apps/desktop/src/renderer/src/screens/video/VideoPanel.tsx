import {
  Button,
  ButtonLink,
  CloseButton,
  Card,
  Field,
  IconCaptions,
  IconChevronRight,
  IconCopy,
  IconDownload,
  IconPencil,
  IconScissors,
  IconSearch,
  IconTextCut,
  Pill,
  Switch,
  Tabs,
} from '@sargo/ui'
import { useMemo, useState } from 'react'
import type { CaptionsDto } from '../../../../shared/api-ops'
import {
  findMatches,
  initialPlan,
  isFiller,
  outputWords,
  planSegments,
  plainText,
  segmentsDuration,
  type EditPlan,
  type OutputLine,
} from '../../../../shared/transcript'
import { api, errorMessage } from '../../api'
import { lineAt } from '../../components/CaptionOverlay'
import { toast } from '../../components/toast'
import { TranscribePrompt } from '../../components/TranscribePrompt'
import { refreshData } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useJob, useMontageProgress } from '../../transcription-store'
import { clock } from '../editeur/useVideoClock'
import s from './Video.module.css'

type Tab = 'edit' | 'transcript'

/** Panneau de la page vidéo (Video.dc.html) : onglets « Modifier » et « Transcription ». */
export function VideoPanel({
  videoId,
  captions,
  lines,
  timeMs,
  onSeek,
}: {
  videoId: string
  captions: CaptionsDto | undefined
  lines: OutputLine[]
  timeMs: number
  onSeek: (ms: number) => void
}) {
  const [tab, setTab] = useState<Tab>('edit')
  return (
    <aside className={s.aside}>
      <Tabs
        label="Panneau"
        className={s.tabs}
        value={tab}
        onChange={setTab}
        items={[
          { value: 'edit', label: 'Modifier' },
          { value: 'transcript', label: 'Transcription' },
        ]}
      >
        {tab === 'edit' ? (
          <EditTab videoId={videoId} captions={captions} lines={lines} />
        ) : (
          <TranscriptTab
            videoId={videoId}
            captions={captions}
            lines={lines}
            timeMs={timeMs}
            onSeek={onSeek}
          />
        )}
      </Tabs>
    </aside>
  )
}

function EditTab({
  videoId,
  captions,
  lines,
}: {
  videoId: string
  captions: CaptionsDto | undefined
  lines: OutputLine[]
}) {
  const job = useJob(videoId)
  const rendering = useMontageProgress(videoId)
  const [pending, setPending] = useState(false)

  // Nombre de mots parasites et durée des silences, dans les clips gardés.
  const stats = useMemo(() => {
    if (!captions) return null
    const base: EditPlan = captions.plan ?? initialPlan(captions.sourceDurationMs)
    const neutral = { ...base, cutFillers: false, cutSilences: false }
    const segs = planSegments(neutral, captions.tracks)
    const fillers = outputWords(captions.tracks, segs).filter((w) => isFiller(w.text)).length
    const silences =
      segmentsDuration(segs) -
      segmentsDuration(planSegments({ ...neutral, cutSilences: true }, captions.tracks))
    return { base, fillers, silencesMs: silences }
  }, [captions])

  const apply = async (patch: Partial<EditPlan>, done: string) => {
    if (!stats) return
    setPending(true)
    try {
      await api('montage.apply', videoId, { ...stats.base, ...patch })
      toast(done)
      refreshData()
    } catch (err) {
      toast(errorMessage(err))
    } finally {
      setPending(false)
    }
  }

  const transcribed = lines.length > 0
  const busy = pending || rendering !== null
  return (
    <div className={s.panelEdit}>
      {!transcribed || (job && job.state !== 'error') ? (
        <TranscribePrompt videoId={videoId} />
      ) : (
        <Card className={s.toolCard}>
          <div className={s.toolRow}>
            <span className={s.toolLabel}>Sous-titres</span>
            <Pill tone="success">Ajoutés</Pill>
          </div>
          <div className={s.toolRow}>
            <span className={s.toolLabel}>
              Retirer les mots parasites <span className={s.count}>· {stats?.fillers ?? 0}</span>
            </span>
            <Switch
              label="Retirer les mots parasites"
              checked={!!captions?.plan?.cutFillers}
              disabled={busy || (!stats?.fillers && !captions?.plan?.cutFillers)}
              onCheckedChange={(on) =>
                void apply(
                  { cutFillers: on },
                  on ? 'Mots parasites retirés' : 'Mots parasites rétablis',
                )
              }
            />
          </div>
          <div className={s.toolRow}>
            <span className={s.toolLabel}>
              Couper les silences{' '}
              <span className={`${s.count} sc-num`}>
                · −{Math.round((stats?.silencesMs ?? 0) / 1000)} s
              </span>
            </span>
            <Switch
              label="Couper les silences"
              checked={!!captions?.plan?.cutSilences}
              disabled={busy || (!stats?.silencesMs && !captions?.plan?.cutSilences)}
              onCheckedChange={(on) =>
                void apply({ cutSilences: on }, on ? 'Silences coupés' : 'Silences rétablis')
              }
            />
          </div>
          {busy && (
            <div className={`${s.busy} sc-num`} role="status">
              Montage en cours… {Math.round((rendering ?? 0) * 100)} %
            </div>
          )}
        </Card>
      )}
      <Card className={s.linksCard}>
        <div className={s.linksLabel}>Modifier et améliorer</div>
        <a href={`#${routes.sousTitres(videoId)}`} className={s.menuRow}>
          <span className={s.tile}>
            <IconCaptions size={16} />
          </span>
          <span className={s.rowText}>
            <span className={s.rowTitle}>Sous-titres</span>
            <span className={s.rowHelp}>Corriger, styliser, exporter</span>
          </span>
          <IconChevronRight size={16} className={s.chevron} />
        </a>
        <a href={`#${routes.montage(videoId)}`} className={s.menuRow}>
          <span className={s.tile}>
            <IconScissors size={16} />
          </span>
          <span className={s.rowText}>
            <span className={s.rowTitle}>Couper et assembler</span>
            <span className={s.rowHelp}>Rogner, scinder, ajouter un clip</span>
          </span>
          <IconChevronRight size={16} className={s.chevron} />
        </a>
        <a href={`#${routes.montage(videoId)}?mode=transcription`} className={s.menuRow}>
          <span className={s.tile}>
            <IconTextCut size={16} />
          </span>
          <span className={s.rowText}>
            <span className={s.rowTitle}>Modifier par la transcription</span>
            <span className={s.rowHelp}>Supprimez un mot, la vidéo suit</span>
          </span>
          <IconChevronRight size={16} className={s.chevron} />
        </a>
      </Card>
    </div>
  )
}

function TranscriptTab({
  videoId,
  captions,
  lines,
  timeMs,
  onSeek,
}: {
  videoId: string
  captions: CaptionsDto | undefined
  lines: OutputLine[]
  timeMs: number
  onSeek: (ms: number) => void
}) {
  const job = useJob(videoId)
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState('')
  const current = lineAt(lines, timeMs)
  const shown = query.trim() ? lines.filter((l) => findMatches(l.text, query).length) : lines

  if (!captions || !lines.length || (job && job.state !== 'error'))
    return (
      <div className={s.panelTranscript}>
        <TranscribePrompt videoId={videoId} />
      </div>
    )

  return (
    <div className={s.panelTranscript}>
      <div className={s.banner}>
        <span className={s.bannerText}>
          Vous pouvez maintenant modifier la vidéo depuis la transcription.
        </span>
        <ButtonLink
          href={`#${routes.montage(videoId)}?mode=transcription`}
          variant="secondary"
          size="sm"
          shape="pill"
        >
          Essayer
        </ButtonLink>
      </div>
      <div className={s.actionsRow}>
        <Button
          variant="secondary"
          size="sm"
          shape="pill"
          aria-pressed={searching}
          onClick={() => {
            setSearching((on) => !on)
            setQuery('')
          }}
        >
          <IconSearch size={14} strokeWidth={2} />
          Rechercher
        </Button>
        <Button
          variant="secondary"
          size="sm"
          shape="pill"
          onClick={() =>
            void navigator.clipboard
              .writeText(plainText(lines))
              .then(() => toast('Transcription copiée'))
          }
        >
          <IconCopy size={14} strokeWidth={2} />
          Copier
        </Button>
        <ButtonLink
          href={`#${routes.sousTitres(videoId)}`}
          variant="secondary"
          size="sm"
          shape="pill"
        >
          <IconPencil size={14} strokeWidth={2} />
          Corriger
        </ButtonLink>
        <Button
          variant="secondary"
          size="sm"
          shape="pill"
          onClick={() =>
            void window.sargo.media.exportSrt(videoId).then((res) => {
              if (res.ok) toast('Sous-titres exportés')
              else if (res.reason === 'failed') toast(res.message ?? 'Export impossible.')
            })
          }
        >
          <IconDownload size={14} strokeWidth={2} />
          Télécharger
        </Button>
      </div>
      {searching && (
        <Field
          label="Rechercher dans la transcription"
          hideLabel
          placeholder="Rechercher dans la transcription"
          icon={<IconSearch size={14} strokeWidth={2} />}
          value={query}
          autoFocus
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation()
              setSearching(false)
              setQuery('')
            }
          }}
          end={
            <CloseButton
              label="Fermer la recherche"
              onClick={() => {
                setSearching(false)
                setQuery('')
              }}
            />
          }
        />
      )}
      <div className={s.lines}>
        {shown.map((l) => (
          <button
            key={`${l.track}:${l.id}`}
            type="button"
            className={s.chap}
            aria-current={current?.id === l.id && current.track === l.track}
            onClick={() => onSeek(l.start)}
          >
            <span className={`${s.chapTime} sc-num`}>{clock(l.start)}</span>
            <span>{l.text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
