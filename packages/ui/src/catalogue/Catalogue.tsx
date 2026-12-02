import { useRef, useState, type ReactNode } from 'react'
import {
  Avatar,
  Badge,
  Button,
  ButtonLink,
  Card,
  CardLink,
  Chip,
  Dialog,
  Field,
  IconArchive,
  IconBell,
  IconBookmark,
  IconClock,
  IconCopy,
  IconEye,
  IconFolder,
  IconFolderMove,
  IconGrid,
  IconHome,
  IconLibrary,
  IconMic,
  IconMonitor,
  IconLink,
  IconList,
  IconMore,
  IconPencil,
  IconPlus,
  IconSearch,
  IconSettings,
  IconTrash,
  Kbd,
  KbdCombo,
  Menu,
  MenuItem,
  MenuSeparator,
  Pill,
  Popover,
  Seg,
  Select,
  Sidebar,
  SidebarBrand,
  SidebarDivider,
  SidebarItem,
  SidebarNav,
  SidebarSection,
  SidebarWorkspace,
  Switch,
  Tabs,
  usePopoverClose,
} from '../index'
import s from './Catalogue.module.css'

/*
 * Page « catalogue » de l'étape 0 : chaque composant de packages/ui dans ses variantes et états.
 * Données neutres uniquement (aucune donnée des maquettes : CLAUDE.md, « Règles de travail »).
 */

const SECTIONS = [
  ['button', 'Button'],
  ['field', 'Field'],
  ['tabs', 'Tabs'],
  ['seg', 'Seg'],
  ['select', 'Select'],
  ['chip', 'Chip'],
  ['switch', 'Switch'],
  ['card', 'Card'],
  ['avatar', 'Avatar'],
  ['pill', 'Pill'],
  ['badge', 'Badge'],
  ['kbd', 'Kbd'],
  ['dialog', 'Dialog'],
  ['popover', 'Popover'],
  ['menu', 'Menu'],
  ['sidebar', 'Sidebar'],
] as const

function Section({
  id,
  title,
  source,
  children,
}: {
  id: string
  title: string
  source: string
  children: ReactNode
}) {
  return (
    <section id={id} className={s.section} aria-labelledby={`${id}-h`} data-component={id}>
      <div className={s.sectionHead}>
        <h2 id={`${id}-h`} className={s.h2}>
          {title}
        </h2>
        <span className={s.source}>{source}</span>
      </div>
      <Card className={s.demo}>{children}</Card>
    </section>
  )
}

function SharePanel() {
  const close = usePopoverClose()
  return (
    <>
      <Field
        label="Rechercher un espace"
        hideLabel
        variant="muted"
        shape="pill"
        icon={<IconSearch size={14} strokeWidth={2} />}
        placeholder="Rechercher"
      />
      <div className={s.popoverRow}>
        <Button variant="ghost" size="sm" onClick={close}>
          Plus d’options
        </Button>
        <Button variant="primary" size="sm" shape="pill" onClick={close}>
          Partager
        </Button>
      </div>
    </>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={s.row}>
      <span className={s.label}>{label}</span>
      {children}
    </div>
  )
}

export function Catalogue() {
  const [tab, setTab] = useState<'videos' | 'captures' | 'archives'>('videos')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [quality, setQuality] = useState<'720' | '1080' | '4k'>('1080')
  const [mic, setMic] = useState<string | null>('usb')
  const [zone, setZone] = useState<string | null>('screen-1')
  const [chip, setChip] = useState<'all' | 'mine' | 'shared'>('all')
  const [switches, setSwitches] = useState({ captions: true, silences: false })
  const [dialog, setDialog] = useState<null | 'rename' | 'delete'>(null)
  const [email, setEmail] = useState('adresse-invalide')
  const [lastAction, setLastAction] = useState('Aucune')
  const renameInput = useRef<HTMLInputElement>(null)

  return (
    <div className={s.page}>
      <main className={s.main}>
        <div className={s.inner}>
          <header>
            <div className={s.eyebrow}>packages/ui</div>
            <h1 className={s.h1}>Catalogue des composants</h1>
            <p className={s.lead}>
              Composants de base de Sargo Clip, reproduits d’après les maquettes de{' '}
              <code>design/</code>. Les valeurs (couleurs, rayons, hauteurs, ombres) viennent de{' '}
              <code>design/tokens.json</code>.
            </p>
          </header>

          <nav aria-label="Composants" className={s.toc}>
            {SECTIONS.map(([id, name]) => (
              <Chip
                key={id}
                size="sm"
                onClick={() => document.getElementById(id)?.scrollIntoView()}
              >
                {name}
              </Chip>
            ))}
          </nav>

          <Section id="button" title="Button" source="Main.dc.html · .btn">
            <Row label="Variantes">
              <Button variant="primary">Nouvelle vidéo</Button>
              <Button variant="secondary">Nouveau dossier</Button>
              <Button variant="ghost">Plus d’options</Button>
              <Button variant="record">Démarrer l’enregistrement</Button>
              <Button variant="danger">Supprimer</Button>
              <Button variant="danger-ghost">Retirer</Button>
            </Row>
            <Row label="Tailles">
              <Button variant="primary" size="sm" data-testid="btn-sm">
                Petit · 32
              </Button>
              <Button variant="primary" data-testid="btn-md">
                Moyen · 40
              </Button>
              <Button variant="primary" size="lg" data-testid="btn-lg">
                Grand · 44
              </Button>
            </Row>
            <Row label="Pilule">
              <Button variant="secondary" shape="pill" data-testid="btn-pill">
                Nouveau dossier
              </Button>
              <Button variant="primary" shape="pill">
                Nouvelle vidéo
              </Button>
              <Button variant="primary" size="sm" shape="pill">
                Partager
              </Button>
            </Row>
            <Row label="Icône seule">
              <Button variant="secondary" iconOnly aria-label="Ajouter">
                <IconPlus />
              </Button>
              <Button variant="ghost" size="sm" iconOnly aria-label="Rechercher">
                <IconSearch />
              </Button>
              <Button variant="secondary" size="sm" shape="pill" iconOnly aria-label="Actions">
                <IconMore size={14} />
              </Button>
            </Row>
            <Row label="États">
              <Button variant="primary" disabled>
                Désactivé
              </Button>
              <ButtonLink variant="secondary" href="#button">
                Lien en forme de bouton
              </ButtonLink>
            </Row>
          </Section>

          <Section id="field" title="Field" source="Main.dc.html · .field · Connexion.dc.html">
            <div className={s.grid2}>
              <Field
                label="Rechercher"
                hideLabel
                variant="muted"
                shape="pill"
                icon={<IconSearch />}
                placeholder="Rechercher des personnes, dossiers, espaces et vidéos"
              />
              <Field label="Titre" defaultValue="Démonstration du produit" data-testid="field-md" />
              <Field
                label="E-mail professionnel"
                type="email"
                size="lg"
                shape="pill"
                placeholder="prenom@entreprise.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={/.+@.+\..+/.test(email) ? undefined : 'Saisissez une adresse e-mail valide.'}
              />
              <Field
                label="Mot de passe"
                type="password"
                size="lg"
                shape="pill"
                labelAside={
                  <a href="#field" style={{ fontSize: 13, color: 'var(--sc-color-text-muted)' }}>
                    Mot de passe oublié ?
                  </a>
                }
                end={
                  <Button variant="ghost" size="sm">
                    Afficher
                  </Button>
                }
              />
            </div>
          </Section>

          <Section id="tabs" title="Tabs" source="Main.dc.html · .tabs">
            <Tabs
              label="Contenus"
              value={tab}
              onChange={setTab}
              trailing={tab === 'videos' ? '6 vidéos' : '0 élément'}
              items={[
                { value: 'videos', label: 'Vidéos' },
                { value: 'captures', label: 'Captures' },
                { value: 'archives', label: 'Archives', count: 2 },
              ]}
            >
              <p style={{ margin: '16px 0 0', color: 'var(--sc-color-text-muted)' }}>
                Panneau actif : <strong>{tab}</strong>. Flèches gauche/droite pour changer d’onglet.
              </p>
            </Tabs>
          </Section>

          <Section id="seg" title="Seg" source="Main.dc.html · .seg">
            <Row label="Arrondi">
              <div style={{ width: 280 }}>
                <Seg
                  label="Qualité"
                  value={quality}
                  onChange={setQuality}
                  options={[
                    { value: '720', label: '720p' },
                    { value: '1080', label: '1080p' },
                    { value: '4k', label: '4K' },
                  ]}
                />
              </div>
            </Row>
            <Row label="Pilule">
              <Seg
                label="Affichage"
                shape="pill"
                value={view}
                onChange={setView}
                options={[
                  { value: 'grid', label: 'Grille', icon: <IconGrid size={14} /> },
                  { value: 'list', label: 'Liste', icon: <IconList size={14} /> },
                ]}
              />
            </Row>
          </Section>

          <Section
            id="select"
            title="Select"
            source="Lanceur.dc.html · .row-link · Enregistreur.dc.html · .opt"
          >
            <div className={s.grid2} style={{ maxWidth: 680 }}>
              <Select
                label="Zone"
                icon={<IconMonitor />}
                value={zone}
                onChange={setZone}
                options={[
                  { value: 'screen-1', label: 'Plein écran · Écran intégré' },
                  { value: 'screen-2', label: 'Plein écran · Écran 2' },
                  { value: 'window-1', label: 'Fenêtre · Navigateur' },
                ]}
              />
              <Select
                label="Micro"
                icon={<IconMic />}
                value={mic}
                onChange={setMic}
                options={[
                  { value: 'builtin', label: 'Micro intégré' },
                  { value: 'usb', label: 'Micro USB' },
                  { value: 'none', label: 'Pas de micro' },
                ]}
              />
            </div>
          </Section>

          <Section id="chip" title="Chip" source="Main.dc.html · .chip">
            <Row label="Filtres">
              {(
                [
                  ['all', 'Toutes'],
                  ['mine', 'Créées par moi'],
                  ['shared', 'Partagées avec moi'],
                ] as const
              ).map(([value, text]) => (
                <Chip key={value} pressed={chip === value} onClick={() => setChip(value)}>
                  {text}
                </Chip>
              ))}
            </Row>
            <Row label="Petite">
              <Chip size="sm" icon={<IconPlus size={12} />}>
                Ajouter un tag
              </Chip>
            </Row>
          </Section>

          <Section id="switch" title="Switch" source="Reglages.dc.html · .switch">
            <div className={s.switchRow}>
              <span className={s.switchText} id="sw-captions">
                Sous-titres automatiques
                <span className={s.switchHint}>Générés à la fin de chaque enregistrement.</span>
              </span>
              <Switch
                labelledBy="sw-captions"
                checked={switches.captions}
                onCheckedChange={(v) => setSwitches((p) => ({ ...p, captions: v }))}
              />
            </div>
            <div className={s.switchRow}>
              <span>Couper les silences</span>
              <Switch
                label="Couper les silences"
                checked={switches.silences}
                onCheckedChange={(v) => setSwitches((p) => ({ ...p, silences: v }))}
              />
            </div>
          </Section>

          <Section id="card" title="Card" source="Main.dc.html · .card, .card-link">
            <div className={s.grid2}>
              <Card style={{ padding: 16 }}>Carte simple (bordure #EAEAEA)</Card>
              <CardLink
                href="#card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  height: 64,
                  padding: '0 16px',
                }}
              >
                <IconFolder size={20} />
                <span style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: 500, fontSize: 13, lineHeight: '18px' }}>Dossier</span>
                  <span
                    style={{
                      fontSize: 12,
                      lineHeight: '16px',
                      color: 'var(--sc-color-text-subtle)',
                    }}
                  >
                    3 vidéos
                  </span>
                </span>
              </CardLink>
              <Card strong selected style={{ padding: 16 }}>
                Carte sélectionnée
              </Card>
            </div>
          </Section>

          <Section id="avatar" title="Avatar" source="Main.dc.html · .avatar">
            <Row label="Tailles">
              {([20, 24, 28, 32, 36, 40, 72] as const).map((size) => (
                <Avatar key={size} name="Alex Exemple" size={size} />
              ))}
            </Row>
            <Row label="Tons">
              <Avatar name="Alex Exemple" tone="ink" />
              <Avatar name="Alex Exemple" tone="muted" />
              <Avatar name="Espace démo" shape="square" size={20} tone="ink" />
              <Avatar name="Équipe test" shape="square" size={20} tone="muted" />
            </Row>
          </Section>

          <Section id="pill" title="Pill" source="Main.dc.html · .pill">
            <Row label="Tons">
              <Pill>Brouillon</Pill>
              <Pill tone="success">Prête</Pill>
              <Pill tone="danger">Expiré</Pill>
              <Pill tone="outline">Lien public</Pill>
            </Row>
          </Section>

          <Section id="badge" title="Badge" source="Main.dc.html · .badge">
            <Row label="Sur miniature">
              <div className={s.thumb}>
                <div className={s.thumbBadges}>
                  <Badge>CC</Badge>
                  <Badge>3:05</Badge>
                </div>
              </div>
            </Row>
            <Row label="Variantes">
              <Badge variant="square">0:42</Badge>
              <Badge variant="count">3</Badge>
            </Row>
          </Section>

          <Section id="kbd" title="Kbd" source="Main.dc.html · .kbd">
            <Row label="Raccourcis">
              <KbdCombo keys={['⌥', '⇧', 'R']} />
              <KbdCombo keys={['⌥', '⇧', 'S']} />
              <KbdCombo keys={['⌘', 'K']} />
              <Kbd>Esc</Kbd>
            </Row>
          </Section>

          <Section id="dialog" title="Dialog" source="Main.dc.html · .scrim, .dialog">
            <Row label="Ouvrir">
              <Button variant="secondary" onClick={() => setDialog('rename')}>
                Renommer la vidéo
              </Button>
              <Button variant="danger-ghost" onClick={() => setDialog('delete')}>
                Supprimer la vidéo
              </Button>
            </Row>
            <Dialog
              open={dialog === 'rename'}
              onClose={() => setDialog(null)}
              title="Renommer la vidéo"
              initialFocusRef={renameInput}
              footer={
                <>
                  <Button variant="secondary" onClick={() => setDialog(null)}>
                    Annuler
                  </Button>
                  <Button variant="primary" onClick={() => setDialog(null)}>
                    Enregistrer
                  </Button>
                </>
              }
            >
              <Field
                ref={renameInput}
                label="Titre"
                hideLabel
                defaultValue="Démonstration du produit"
              />
            </Dialog>
            <Dialog
              open={dialog === 'delete'}
              onClose={() => setDialog(null)}
              role="alertdialog"
              tone="danger"
              icon={<IconTrash size={18} />}
              title="Supprimer « Démonstration du produit » ?"
              description="Les liens partagés cesseront de fonctionner. La vidéo reste 30 jours dans la corbeille avant suppression définitive."
              footer={
                <>
                  <Button variant="secondary" onClick={() => setDialog(null)}>
                    Annuler
                  </Button>
                  <Button variant="danger" onClick={() => setDialog(null)}>
                    Supprimer
                  </Button>
                </>
              }
            />
          </Section>

          <Section id="popover" title="Popover" source="Main.dc.html · Partager dans un espace">
            <Popover
              label="Partager dans un espace"
              title="Partager dans un espace"
              trigger={(props) => (
                <Button variant="secondary" size="sm" {...props}>
                  Non partagée
                </Button>
              )}
            >
              <SharePanel />
            </Popover>
          </Section>

          <Section id="menu" title="Menu" source="Main.dc.html · menu « … »">
            <Row label="Actions">
              <Menu
                label="Actions pour « Démonstration du produit »"
                placement="bottom-start"
                trigger={(props) => (
                  <Button
                    variant="secondary"
                    size="sm"
                    shape="pill"
                    iconOnly
                    aria-label="Actions pour « Démonstration du produit »"
                    {...props}
                  >
                    <IconMore size={14} />
                  </Button>
                )}
              >
                <MenuItem icon={<IconPencil />} onSelect={() => setLastAction('Renommer')}>
                  Renommer
                </MenuItem>
                <MenuItem icon={<IconFolderMove />} onSelect={() => setLastAction('Déplacer')}>
                  Déplacer vers…
                </MenuItem>
                <MenuItem icon={<IconCopy />} onSelect={() => setLastAction('Dupliquer')}>
                  Dupliquer
                </MenuItem>
                <MenuItem icon={<IconLink />} onSelect={() => setLastAction('Copier le lien')}>
                  Copier le lien
                </MenuItem>
                <MenuItem icon={<IconEye />} onSelect={() => setLastAction('Voir comme le client')}>
                  Voir comme le client
                </MenuItem>
                <MenuSeparator />
                <MenuItem icon={<IconArchive />} onSelect={() => setLastAction('Archiver')}>
                  Archiver
                </MenuItem>
                <MenuItem danger icon={<IconTrash />} onSelect={() => setLastAction('Supprimer')}>
                  Supprimer
                </MenuItem>
              </Menu>
              <span role="status" style={{ color: 'var(--sc-color-text-muted)', fontSize: 13 }}>
                Dernière action : {lastAction}
              </span>
            </Row>
          </Section>

          <Section id="sidebar" title="Sidebar" source="Main.dc.html · <aside>">
            <div className={s.sidebarFrame}>
              <Sidebar>
                <SidebarBrand href="#sidebar" />
                <SidebarWorkspace name="Espace démo" meta="1 membre" inviteHref="#sidebar" />
                <SidebarNav label="Navigation principale (exemple)">
                  <SidebarItem href="#sidebar" icon={<IconHome size={18} />}>
                    Accueil
                  </SidebarItem>
                  <SidebarItem href="#sidebar" icon={<IconLibrary size={18} />} current>
                    Ma bibliothèque
                  </SidebarItem>
                  <SidebarItem href="#sidebar" icon={<IconBell size={18} />} count={3}>
                    Notifications
                  </SidebarItem>
                  <SidebarItem href="#sidebar" icon={<IconBookmark size={18} />}>
                    À regarder plus tard
                  </SidebarItem>
                  <SidebarItem href="#sidebar" icon={<IconClock size={18} />}>
                    Historique
                  </SidebarItem>
                  <SidebarItem href="#sidebar" icon={<IconSettings size={18} />}>
                    Réglages
                  </SidebarItem>
                </SidebarNav>
                <SidebarDivider />
                <SidebarSection title="Espaces" onAdd={() => undefined} addLabel="Nouvel espace">
                  <SidebarItem href="#sidebar" size="sm" icon={<IconSearch />}>
                    Parcourir les espaces
                  </SidebarItem>
                  <SidebarItem
                    href="#sidebar"
                    size="sm"
                    icon={
                      <Avatar name="Espace démo" shape="square" size={20} tone="ink" decorative />
                    }
                  >
                    Espace démo
                  </SidebarItem>
                </SidebarSection>
              </Sidebar>
            </div>
          </Section>
        </div>
      </main>
    </div>
  )
}
