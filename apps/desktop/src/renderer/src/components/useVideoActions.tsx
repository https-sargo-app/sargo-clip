import { Button, Chip, Dialog, Field, IconFolder, IconTrash } from '@sargo/ui'
import { useRef, useState, type ReactNode } from 'react'
import { t } from '../../../shared/i18n'
import type { FolderDto, VideoDto } from '../../../shared/library'
import { api, errorMessage } from '../api'
import { refreshData } from '../hooks/useAsync'
import { ShareDialog } from './ShareDialog'
import { toast } from './toast'
import type { VideoCardActions } from './VideoCard'

type Dlg =
  | { kind: 'rename'; videos: VideoDto[]; draft: string }
  | { kind: 'move'; videos: VideoDto[]; folderId: string | null }
  | { kind: 'delete'; videos: VideoDto[] }
  | { kind: 'folder'; draft: string }
  | null

export interface VideoActionsOptions {
  folders: FolderDto[]
  /** Retire ou remplace des vidéos dans la liste affichée (mise à jour immédiate). */
  update: (fn: (list: VideoDto[]) => VideoDto[]) => void
}

/**
 * Actions sur les vidéos (Main.dc.html) : renommer, déplacer, dupliquer, archiver,
 * supprimer (corbeille), afficher le fichier ; « Annuler » dans le message de confirmation.
 */
export function useVideoActions({ folders, update }: VideoActionsOptions) {
  const [dlg, setDlg] = useState<Dlg>(null)
  const [error, setError] = useState<string | null>(null)
  const [sharing, setSharing] = useState<VideoDto | null>(null)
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
      if (message) {
        toast(
          message,
          undo ? () => void undo().then(refreshData, (e) => toast(errorMessage(e))) : undefined,
        )
      }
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

  const archive = (videos: VideoDto[]) => {
    remove(videos)
    void run(
      () => each(videos, (v) => api('videos.action', v.id, 'archive')),
      t('composants.videosArchivees', { count: videos.length }),
      () => each(videos, (v) => api('videos.action', v.id, 'unarchive')),
    )
  }
  const unarchive = (videos: VideoDto[]) => {
    remove(videos)
    void run(
      () => each(videos, (v) => api('videos.action', v.id, 'unarchive')),
      t('composants.videosDesarchivees', { count: videos.length }),
      () => each(videos, (v) => api('videos.action', v.id, 'archive')),
    )
  }
  const rename = (v: VideoDto, title: string) =>
    void run(() => api('videos.update', v.id, { title }), t('composants.videoRenommee'))

  const actions: VideoCardActions = {
    share: (v) => setSharing(v),
    rename: (v) => setDlg({ kind: 'rename', videos: [v], draft: v.title }),
    move: (v) => setDlg({ kind: 'move', videos: [v], folderId: v.folderId }),
    duplicate: (v) => void run(() => api('videos.duplicate', v.id), t('composants.videoDupliquee')),
    archive: (v) => archive([v]),
    unarchive: (v) => unarchive([v]),
    trash: (v) => setDlg({ kind: 'delete', videos: [v] }),
    reveal: (v) => void api('videos.reveal', v.id).catch((err) => toast(errorMessage(err))),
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
  const deleteTitle = (videos: VideoDto[]) =>
    videos.length === 1
      ? t('composants.supprimerVideo', { title: videos[0]!.title })
      : t('composants.supprimerVideos', { count: videos.length })

  const dialogs: ReactNode = (
    <>
      {sharing && <ShareDialog key={sharing.id} video={sharing} onClose={() => setSharing(null)} />}
      <Dialog
        open={dlg?.kind === 'rename'}
        onClose={close}
        title={t('composants.renommerVideo')}
        closeLabel={t('composants.fermer')}
        initialFocusRef={inputRef}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              {t('composants.annuler')}
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                dlg?.kind === 'rename' && dlg.draft.trim() && rename(dlg.videos[0]!, dlg.draft)
              }
            >
              {t('composants.enregistrer')}
            </Button>
          </>
        }
      >
        {dlg?.kind === 'rename' && (
          <Field
            ref={inputRef}
            label={t('composants.titre')}
            hideLabel
            value={dlg.draft}
            onChange={(e) => setDlg({ ...dlg, draft: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && dlg.draft.trim()) rename(dlg.videos[0]!, dlg.draft)
            }}
            error={error ?? undefined}
          />
        )}
      </Dialog>

      <Dialog
        open={dlg?.kind === 'move'}
        onClose={close}
        title={t('composants.deplacerVersDossier')}
        closeLabel={t('composants.fermer')}
        description={
          dlg?.kind === 'move'
            ? t('composants.nbVideosADeplacer', { count: dlg.videos.length })
            : undefined
        }
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              {t('composants.annuler')}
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
                  name ? t('composants.deplaceVers', { name }) : t('composants.retireDuDossier'),
                  () =>
                    Promise.all(
                      previous.map(([id, folderId]) => api('videos.update', id, { folderId })),
                    ),
                )
              }}
            >
              {t('composants.deplacer')}
            </Button>
          </>
        }
      >
        {dlg?.kind === 'move' && (
          <div
            role="radiogroup"
            aria-label={t('composants.dossier')}
            style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
          >
            {[{ id: null as string | null, name: t('composants.aucunDossier') }, ...folders].map(
              (f) => (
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
              ),
            )}
            {folders.length === 0 && (
              <span style={{ fontSize: 13, color: 'var(--sc-color-text-subtle)' }}>
                {t('composants.creerDossierDabord')}
              </span>
            )}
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
        title={dlg?.kind === 'delete' ? deleteTitle(dlg.videos) : ''}
        description={t('composants.supprimerDescription')}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              {t('composants.annuler')}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (dlg?.kind !== 'delete') return
                const videos = dlg.videos
                remove(videos)
                void run(
                  () => each(videos, (v) => api('videos.action', v.id, 'trash')),
                  t('composants.videosSupprimees', { count: videos.length }),
                  () => each(videos, (v) => api('videos.action', v.id, 'restore')),
                )
              }}
            >
              {t('composants.supprimer')}
            </Button>
          </>
        }
      />

      <Dialog
        open={dlg?.kind === 'folder'}
        onClose={close}
        title={t('composants.nouveauDossier')}
        closeLabel={t('composants.fermer')}
        initialFocusRef={inputRef}
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              {t('composants.annuler')}
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                dlg?.kind === 'folder' &&
                void run(() => api('folders.create', dlg.draft), t('composants.dossierCree'))
              }
            >
              {t('composants.creer')}
            </Button>
          </>
        }
      >
        {dlg?.kind === 'folder' && (
          <Field
            ref={inputRef}
            label={t('composants.nomDossier')}
            value={dlg.draft}
            onChange={(e) => setDlg({ ...dlg, draft: e.target.value })}
            error={error ?? undefined}
          />
        )}
      </Dialog>
    </>
  )

  return { actions, bulk, dialogs, share: setSharing }
}
