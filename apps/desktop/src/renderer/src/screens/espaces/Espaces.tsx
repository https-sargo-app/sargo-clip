import type { SpaceKind } from '@sargo/api'
import { Button, Card, Dialog, Field, IconPlus, IconSearch, Seg } from '@sargo/ui'
import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { refreshData, useAsync } from '../../hooks/useAsync'
import { routes } from '../../routes'
import { useWorkspace } from '../../session'
import page from '../bibliotheque/Page.module.css'
import s from './Espaces.module.css'
import { kindLabel, MembershipButton, SpaceAvatar } from './spaceUi'

type Filter = 'all' | 'mine' | 'open'

/** Écran 17 — Parcourir les espaces. */
export function Espaces() {
  const workspace = useWorkspace()
  const ws = workspace?.id ?? null
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const spaces = useAsync(() => (ws ? api('spaces.list', ws) : Promise.resolve([])), [ws])
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const creating = params.get('nouveau') === '1'

  const needle = q.trim().toLowerCase()
  const list = (spaces.data ?? []).filter(
    (sp) =>
      (!needle || sp.name.toLowerCase().includes(needle)) &&
      (filter === 'all' ||
        (filter === 'mine'
          ? sp.membership === 'member' || sp.membership === 'manager'
          : sp.kind === 'open')),
  )

  return (
    <div className={page.page}>
      <div className={page.head}>
        <div className={page.titles}>
          <div className={page.eyebrow}>{workspace?.name}</div>
          <h1 className={page.h1}>Parcourir les espaces</h1>
        </div>
        <Button variant="primary" onClick={() => setParams({ nouveau: '1' })}>
          <IconPlus />
          Créer un espace
        </Button>
      </div>
      <div className={s.toolbar}>
        <Field
          label="Filtrer les espaces"
          hideLabel
          shape="pill"
          icon={<IconSearch />}
          placeholder="Filtrer par nom"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          wrapperClassName={s.filter}
        />
        <Seg
          label="Filtre"
          shape="pill"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'Tous' },
            { value: 'mine', label: 'Mes espaces' },
            { value: 'open', label: 'Ouverts' },
          ]}
        />
      </div>
      <div className={s.grid}>
        {list.map((sp) => (
          <Card key={sp.id} className={s.card} as="article" aria-label={sp.name}>
            <div className={s.cardHead}>
              <SpaceAvatar space={sp} size={40} />
              <span className={s.cardTitles}>
                <a href={`#${routes.espace(sp.id)}`} className={s.cardName}>
                  {sp.name}
                </a>
                <span className={s.kind}>{kindLabel(sp)}</span>
              </span>
            </div>
            <p className={s.desc}>
              {sp.description ||
                (sp.isDefault ? 'Toutes les vidéos partagées avec l’ensemble de l’équipe.' : '')}
            </p>
            <div className={s.cardFoot}>
              <span className={`${s.counts} sc-num`}>
                {sp.memberCount} membre{sp.memberCount > 1 ? 's' : ''} · {sp.videoCount} vidéo
                {sp.videoCount > 1 ? 's' : ''}
              </span>
              <MembershipButton space={sp} />
            </div>
          </Card>
        ))}
      </div>
      <CreateSpaceDialog
        open={creating}
        workspaceId={ws}
        workspaceName={workspace?.name ?? ''}
        onClose={() => setParams({})}
        onCreated={(id) => navigate(routes.espace(id))}
      />
    </div>
  )
}

function CreateSpaceDialog({
  open,
  workspaceId,
  workspaceName,
  onClose,
  onCreated,
}: {
  open: boolean
  workspaceId: string | null
  workspaceName: string
  onClose: () => void
  onCreated: (id: string) => void
}) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [kind, setKind] = useState<SpaceKind>('open')
  const [error, setError] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  const create = async () => {
    if (!workspaceId) return
    try {
      const space = await api('spaces.create', workspaceId, { name, description, kind })
      toast(`Espace « ${space.name} » créé`)
      setName('')
      setDescription('')
      setError(null)
      refreshData()
      onCreated(space.id)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Créer un espace"
      width={480}
      initialFocusRef={nameRef}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button variant="primary" onClick={() => void create()}>
            Créer l’espace
          </Button>
        </>
      }
    >
      <Field
        ref={nameRef}
        label="Nom"
        shape="pill"
        placeholder="Ex. Support client"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={error ?? undefined}
      />
      <Field
        label="Description · facultatif"
        placeholder="À quoi sert cet espace ?"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className={s.access} role="radiogroup" aria-labelledby="access-label">
        <span id="access-label" className={s.accessLabel}>
          Accès
        </span>
        {(
          [
            ['open', 'Ouvert', `Tous les membres de ${workspaceName} peuvent le rejoindre.`],
            ['closed', 'Fermé', 'Seules les personnes invitées voient son contenu.'],
          ] as const
        ).map(([value, label, help]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={kind === value}
            className={s.accessOption}
            onClick={() => setKind(value)}
          >
            <span className={s.accessText}>
              <span className={s.accessName}>{label}</span>
              <span className={s.accessHelp}>{help}</span>
            </span>
          </button>
        ))}
      </div>
    </Dialog>
  )
}
