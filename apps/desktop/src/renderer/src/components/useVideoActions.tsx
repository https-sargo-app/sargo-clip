import type { FolderDto, SpaceDto, VideoDto } from '@sargo/api'
import {
  Avatar,
  Button,
  Chip,
  Dialog,
  Field,
  IconFolder,
  IconTrash,
  Popover,
  usePopoverClose,
} from '@sargo/ui'
import { useRef, useState, type ReactNode } from 'react'
import { api, errorMessage } from '../api'
import { refreshData } from '../hooks/useAsync'
import { routes } from '../routes'
import { toast } from './toast'
import { ShareButtonContent, videoCardStyles as s, type VideoCardActions } from './VideoCard'

type Dlg =
  | { kind: 'rename'; videos: VideoDto[]; draft: string }
  | { kind: 'move'; videos: VideoDto[]; folderId: string | null }
  | { kind: 'delete'; videos: VideoDto[] }
  | { kind: 'folder'; draft: string }
  | null

export interface VideoActionsOptions {
  workspaceId: string | null
  folders: FolderDto[]
  spaces: SpaceDto[]
  /** Espace dans lequel créer les dossiers (écran 11), sinon la bibliothèque. */
  spaceId?: string
  /** Retire ou remplace des vidéos dans la liste affichée (mise à jour immédiate). */
  update: (fn: (list: VideoDto[]) => VideoDto[]) => void
}

/**
 * Actions sur les vidéos (Main.dc.html) : renommer, déplacer, dupliquer, archiver,
 * supprimer (corbeille), avec dialogues et « Annuler » dans le message de confirmation.
 */
export function useVideoActions({
  workspaceId,
  folders,
  spaces,
  spaceId,
  update,
}: VideoActionsOptions) {
  const [dlg, setDlg] = useState<Dlg>(null)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const run = async (
    fn: () => Promise<unknown>,
    message?: string,
    undo?: () => Promise<unknown>,
  ) => {
    try {
      await fn()
      setDlg(null)
      setError(null)
      if (message)
        toast(
          message,
          undo ? () => void undo().then(refreshData, (e) => toast(errorMessage(e))) : undefined,
        )
      refreshData()
    } catch (err) {
      if (dlg) setError(errorMessage(err))
      else toast(errorMessage(err))
    }
  }
  const remove = (videos: VideoDto[]) => {
    const ids = new Set(videos.map((v) => v.id))
    update((list) => list.filter((v) => !ids.has(v.id)))
  }
  const each = (videos: VideoDto[], fn: (v: VideoDto) => Promise<unknown>) =>
    Promise.all(videos.map(fn))
  const plural = (n: number, one: string, many: string) => (n > 1 ? `${n} ${many}` : one)

  const archive = (videos: VideoDto[]) => {
    remove(videos)
    void run(
      () => each(videos, (v) => api('videos.action', v.id, 'archive')),
      plural(videos.length, 'Vidéo archivée', 'vidéos archivées'),
      () => each(videos, (v) => api('videos.action', v.id, 'unarchive')),
    )
  }
  const unarchive = (videos: VideoDto[]) => {
    remove(videos)
    void run(
      () => each(videos, (v) => api('videos.action', v.id, 'unarchive')),
      plural(videos.length, 'Vidéo désarchivée', 'vidéos désarchivées'),
      () => each(videos, (v) => api('videos.action', v.id, 'archive')),
    )
  }

  const actions: VideoCardActions = {
    rename: (v) => setDlg({ kind: 'rename', videos: [v], draft: v.title }),
    move: (v) => setDlg({ kind: 'move', videos: [v], folderId: v.folderId }),
    duplicate: (v) => void run(() => api('videos.duplicate', v.id), 'Vidéo dupliquée'),
    archive: (v) => archive([v]),
    unarchive: (v) => unarchive([v]),
    trash: (v) => setDlg({ kind: 'delete', videos: [v] }),
  }

  const bulk = {
    move: (videos: VideoDto[]) => setDlg({ kind: 'move', videos, folderId: null }),
    archive,
    trash: (videos: VideoDto[]) => setDlg({ kind: 'delete', videos }),
    newFolder: () => setDlg({ kind: 'folder', draft: '' }),
  }

  const close = () => {
    setDlg(null)
    setError(null)
  }
  const title17 = (videos: VideoDto[]) =>
    videos.length === 1 ? `« ${videos[0]!.title} »` : `${videos.length} vidéos`

  const dialogs: ReactNode = (
    <>
      <Dialog
        open={dlg?.kind === 'rename'}
        onClose={close}
        title="Renommer la vidéo"
        initialFocusRef={inputRef}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Annuler
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (dlg?.kind !== 'rename' || !dlg.draft.trim()) return
                const v = dlg.videos[0]!
                void run(() => api('videos.update', v.id, { title: dlg.draft }), 'Vidéo renommée')
              }}
            >
              Enregistrer
            </Button>
          </>
        }
      >
        {dlg?.kind === 'rename' && (
          <Field
            ref={inputRef}
            label="Titre"
            hideLabel
            value={dlg.draft}
            onChange={(e) => setDlg({ ...dlg, draft: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && dlg.draft.trim()) {
                const v = dlg.videos[0]!
                void run(() => api('videos.update', v.id, { title: dlg.draft }), 'Vidéo renommée')
              }
            }}
            error={error ?? undefined}
          />
        )}
      </Dialog>

      <Dialog
        open={dlg?.kind === 'move'}
        onClose={close}
        title="Déplacer vers un dossier"
        description={dlg?.kind === 'move' ? `${dlg.videos.length} vidéo(s)` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Annuler
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (dlg?.kind !== 'move') return
                const name = folders.find((f) => f.id === dlg.folderId)?.name
                const previous = dlg.videos.map((v) => [v.id, v.folderId] as const)
                void run(
                  () =>
                    each(dlg.videos, (v) => api('videos.update', v.id, { folderId: dlg.folderId })),
                  name ? `Déplacé vers « ${name} »` : 'Retiré du dossier',
                  () =>
                    Promise.all(
                      previous.map(([id, folderId]) => api('videos.update', id, { folderId })),
                    ),
                )
              }}
            >
              Déplacer
            </Button>
          </>
        }
      >
        {dlg?.kind === 'move' && (
          <div
            role="radiogroup"
            aria-label="Dossier"
            style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
          >
            {[{ id: null as string | null, name: 'Aucun dossier' }, ...folders].map((f) => (
              <Chip
                key={f.id ?? 'aucun'}
                role="radio"
                aria-checked={dlg.folderId === f.id}
                onClick={() => setDlg({ ...dlg, folderId: f.id })}
                icon={<IconFolder />}
                style={{
                  height: 44,
                  borderRadius: 10,
                  justifyContent: 'flex-start',
                  padding: '0 12px',
                  gap: 10,
                }}
              >
                {f.name}
              </Chip>
            ))}
          </div>
        )}
        {error && (
          <div role="alert" style={{ color: 'var(--sc-color-danger)', fontSize: 13 }}>
            {error}
          </div>
        )}
      </Dialog>

      <Dialog
        open={dlg?.kind === 'delete'}
        onClose={close}
        role="alertdialog"
        tone="danger"
        icon={<IconTrash size={18} />}
        title={dlg?.kind === 'delete' ? `Supprimer ${title17(dlg.videos)} ?` : ''}
        description="Les liens partagés cesseront de fonctionner. La vidéo reste 30 jours dans la corbeille avant suppression définitive."
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Annuler
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (dlg?.kind !== 'delete') return
                const videos = dlg.videos
                remove(videos)
                void run(
                  () => each(videos, (v) => api('videos.action', v.id, 'trash')),
                  plural(videos.length, 'Vidéo supprimée', 'vidéos supprimées'),
                  () => each(videos, (v) => api('videos.action', v.id, 'restore')),
                )
              }}
            >
              Supprimer
            </Button>
          </>
        }
      />

      <Dialog
        open={dlg?.kind === 'folder'}
        onClose={close}
        title="Nouveau dossier"
        initialFocusRef={inputRef}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Annuler
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (dlg?.kind !== 'folder' || !workspaceId) return
                void run(
                  () =>
                    api('folders.create', workspaceId, {
                      name: dlg.draft,
                      spaceId: spaceId ?? null,
                    }),
                  'Dossier créé',
                )
              }}
            >
              Créer
            </Button>
          </>
        }
      >
        {dlg?.kind === 'folder' && (
          <Field
            ref={inputRef}
            label="Nom du dossier"
            value={dlg.draft}
            onChange={(e) => setDlg({ ...dlg, draft: e.target.value })}
            error={error ?? undefined}
          />
        )}
      </Dialog>
    </>
  )

  /** Bouton « Non partagée ▾ » et popover « Partager dans un espace ». */
  const share = (v: VideoDto) =>
    v.canEdit ? (
      <Popover
        label="Partager dans un espace"
        title="Partager dans un espace"
        trigger={(props) => (
          <button type="button" className={s.shareBtn} {...props}>
            <ShareButtonContent video={v} />
          </button>
        )}
      >
        <SharePanel
          video={v}
          spaces={spaces}
          onShared={(name) => toast(`Vidéo partagée dans « ${name} »`)}
        />
      </Popover>
    ) : (
      <span className={s.shareBtn}>
        <ShareButtonContent video={v} />
      </span>
    )

  return { actions, bulk, dialogs, share }
}

function SharePanel({
  video,
  spaces,
  onShared,
}: {
  video: VideoDto
  spaces: SpaceDto[]
  onShared: (name: string) => void
}) {
  const close = usePopoverClose()
  const [query, setQuery] = useState('')
  const available = spaces.filter(
    (sp) =>
      (sp.membership === 'member' || sp.membership === 'manager') &&
      !video.spaces.some((x) => x.id === sp.id),
  )
  const matches = available.filter((sp) =>
    sp.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const [chosen, setChosen] = useState<string | null>(null)
  const target = matches.find((sp) => sp.id === chosen) ?? matches[0]

  return (
    <>
      <Field
        label="Rechercher un espace"
        hideLabel
        variant="muted"
        shape="pill"
        placeholder="Rechercher"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {matches.length === 0 ? (
        <div className={s.spaceHelp}>Aucun autre espace disponible.</div>
      ) : (
        <div
          role="radiogroup"
          aria-label="Espace"
          style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
        >
          {matches.slice(0, 4).map((sp) => (
            <button
              key={sp.id}
              type="button"
              role="radio"
              aria-checked={sp.id === target?.id}
              className={s.spaceCard}
              style={{
                border: 0,
                textAlign: 'left',
                cursor: 'pointer',
                background: sp.id === target?.id ? undefined : 'transparent',
              }}
              onClick={() => setChosen(sp.id)}
            >
              <Avatar
                name={sp.name.replace(/^Tout /, '')}
                shape="square"
                size={22}
                tone={sp.isDefault ? 'ink' : 'muted'}
                decorative
              />
              <span className={s.spaceText}>
                {sp.name}
                <span className={s.spaceHelp}>
                  {sp.isDefault
                    ? 'Visible par tous les membres de l’espace'
                    : sp.kind === 'open'
                      ? 'Espace ouvert'
                      : 'Espace fermé'}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
      <div className={s.popoverRow}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            close()
            location.hash = routes.video(video.id)
          }}
        >
          Plus d’options
        </Button>
        <Button
          variant="primary"
          size="sm"
          shape="pill"
          disabled={!target}
          onClick={() => {
            if (!target) return
            void api('spaces.shareVideo', target.id, video.id).then(
              () => {
                close()
                onShared(target.name)
                refreshData()
              },
              (err) => toast(errorMessage(err)),
            )
          }}
        >
          Partager
        </Button>
      </div>
    </>
  )
}
