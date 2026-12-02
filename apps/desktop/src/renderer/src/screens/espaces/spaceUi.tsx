import type { SpaceDto } from '@sargo/api'
import { Avatar, Button } from '@sargo/ui'
import { api, errorMessage } from '../../api'
import { toast } from '../../components/toast'
import { refreshData } from '../../hooks/useAsync'

export const spaceLetterName = (sp: Pick<SpaceDto, 'name'>) => sp.name.replace(/^Tout /, '')

export function kindLabel(sp: SpaceDto): string {
  if (sp.isDefault) return 'Espace par défaut'
  return sp.kind === 'open' ? 'Ouvert' : 'Fermé · sur invitation'
}

export function SpaceAvatar({ space, size }: { space: SpaceDto; size: 36 | 40 }) {
  return (
    <Avatar
      name={spaceLetterName(space)}
      shape="square"
      size={size}
      tone={space.isDefault ? 'ink' : 'muted'}
      decorative
      style={{ borderRadius: 10 }}
    />
  )
}

/** Bouton d'adhésion (Espaces.dc.html) : Membre, Quitter, Rejoindre, Demander l’accès. */
export function MembershipButton({
  space,
  onChange,
}: {
  space: SpaceDto
  onChange?: (s: SpaceDto) => void
}) {
  const run = (op: 'spaces.join' | 'spaces.leave', message: string) =>
    void api(op, space.id).then(
      (updated) => {
        onChange?.(updated)
        toast(message)
        refreshData()
      },
      (err) => toast(errorMessage(err)),
    )
  if (space.isDefault) {
    return (
      <Button variant="secondary" size="sm" disabled>
        Membre
      </Button>
    )
  }
  if (space.membership === 'member' || space.membership === 'manager') {
    return (
      <Button
        variant="secondary"
        size="sm"
        onClick={() => run('spaces.leave', `Vous avez quitté « ${space.name} »`)}
      >
        Quitter
      </Button>
    )
  }
  if (space.membership === 'requested') {
    return (
      <Button variant="secondary" size="sm" disabled>
        Demande envoyée
      </Button>
    )
  }
  return space.kind === 'open' ? (
    <Button
      variant="primary"
      size="sm"
      onClick={() => run('spaces.join', `Vous avez rejoint « ${space.name} »`)}
    >
      Rejoindre
    </Button>
  ) : (
    <Button
      variant="primary"
      size="sm"
      onClick={() => run('spaces.join', 'Demande d’accès envoyée')}
    >
      Demander l’accès
    </Button>
  )
}
