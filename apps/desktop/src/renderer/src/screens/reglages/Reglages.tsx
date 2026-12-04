import { Button, Chip, Dialog, IconCheck, IconFolder, KbdCombo, Seg, Switch, Tabs } from '@sargo/ui'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BRAND_CREDIT, BRAND_CTA, DOWNLOAD_URL } from '../../../../shared/brand'
import { LANGUAGES } from '../../../../shared/transcript'
import {
  formatBytes,
  type AppSettings,
  type ArchiveRetention,
  type VideoQuality,
} from '../../../../shared/settings'
import { api, errorMessage } from '../../api'
import { modKey } from '../../components/SearchDialog'
import { toast } from '../../components/toast'
import { useAsync } from '../../hooks/useAsync'
import { useCapabilities } from '../../hooks/useCapabilities'
import { saveSettings, useSettings } from '../../settings/useSettings'
import { checkForUpdates, updateLabel, useUpdates } from '../../settings/useUpdates'
import { useModel } from '../../transcription-store'
import s from './Reglages.module.css'

type Tab = 'general' | 'enregistrement' | 'sous-titres' | 'donnees' | 'a-propos'
const TABS: { value: Tab; label: string }[] = [
  { value: 'general', label: 'Général' },
  { value: 'enregistrement', label: 'Enregistrement' },
  { value: 'sous-titres', label: 'Sous-titres' },
  { value: 'donnees', label: 'Données' },
  { value: 'a-propos', label: 'À propos' },
]

/** Sections enregistrées séparément (boutons « Enregistrer » / « Annuler » de chacune). */
type SectionKey = 'updates' | 'rec' | 'cap' | 'ret'
type Drafts = Partial<Record<SectionKey, Partial<AppSettings>>>

const QUALITIES: { value: VideoQuality; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: '720', label: '720p' },
  { value: '1080', label: '1080p' },
  { value: '4k', label: '4K' },
]
const RETENTIONS: { value: ArchiveRetention; label: string }[] = [
  { value: '6', label: '6 mois' },
  { value: '12', label: '1 an' },
  { value: '24', label: '2 ans' },
  { value: 'never', label: 'Jamais' },
]
const SAVED_MS = 2200

/** Écran 9 — Réglages (Reglages.dc.html, sans compte ni espace : tout est local). */
export function Reglages() {
  const [params, setParams] = useSearchParams()
  const tab = (TABS.find((t) => t.value === params.get('onglet'))?.value ?? 'general') as Tab
  const { settings } = useSettings()
  const caps = useCapabilities()
  const [drafts, setDrafts] = useState<Drafts>({})
  const [saved, setSaved] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), [])

  const value = <K extends keyof AppSettings>(section: SectionKey, key: K): AppSettings[K] =>
    (drafts[section]?.[key] as AppSettings[K] | undefined) ?? settings[key]
  const edit = (section: SectionKey, patch: Partial<AppSettings>) =>
    setDrafts((d) => ({ ...d, [section]: { ...d[section], ...patch } }))
  const dirty = (section: SectionKey) =>
    Object.entries(drafts[section] ?? {}).some(([k, v]) => settings[k as keyof AppSettings] !== v)
  const cancel = (section: SectionKey) => setDrafts((d) => ({ ...d, [section]: undefined }))
  const save = async (section: SectionKey) => {
    const patch = drafts[section]
    if (!patch || !dirty(section)) return
    try {
      await saveSettings(patch)
      cancel(section)
      if (timer.current) clearTimeout(timer.current)
      setSaved(true)
      timer.current = setTimeout(() => setSaved(false), SAVED_MS)
    } catch (err) {
      toast(errorMessage(err))
    }
  }
  const saveButtons = (section: SectionKey) => (
    <div className={s.buttons}>
      <Button
        size="sm"
        shape="pill"
        variant={dirty(section) ? 'primary' : 'secondary'}
        disabled={!dirty(section)}
        onClick={() => void save(section)}
      >
        Enregistrer
      </Button>
      <Button size="sm" shape="pill" variant="ghost" onClick={() => cancel(section)}>
        Annuler
      </Button>
    </div>
  )
  const toggle = (section: SectionKey, key: BoolKey, label: string, help: string) => (
    <div className={s.toggle}>
      <span className={s.toggleText}>
        <span className={s.toggleLabel}>{label}</span>
        <span className={s.help}>{help}</span>
      </span>
      <Switch
        label={label}
        checked={value(section, key)}
        onCheckedChange={(on) => edit(section, { [key]: on })}
      />
    </div>
  )

  return (
    <div className={s.page}>
      <div className={s.titles}>
        <div className={s.eyebrow}>Sargo Clip</div>
        <h1 className={s.h1}>Réglages</h1>
      </div>
      <Tabs
        label="Réglages"
        items={TABS}
        value={tab}
        onChange={(t) => setParams(t === 'general' ? {} : { onglet: t }, { replace: true })}
        panelClassName={s.panel}
      >
        {tab === 'general' && (
          <>
            <ShareFolderSection folder={settings.shareFolder} />
            <Section
              id="h-maj"
              title="Mises à jour"
              lead="Les nouvelles versions sont publiées sur la page GitHub du projet."
            >
              <div className={s.toggles}>
                {toggle(
                  'updates',
                  'checkUpdates',
                  'Rechercher au démarrage',
                  'Seul le numéro de la dernière version est demandé ; aucune donnée n’est envoyée.',
                )}
              </div>
              {saveButtons('updates')}
            </Section>
          </>
        )}

        {tab === 'enregistrement' && (
          <>
            <Section
              id="h-rec"
              title="Enregistrement"
              lead="Réglages appliqués à chaque nouvel enregistrement."
            >
              <div className={s.field}>
                <span className={s.fieldLabel} aria-hidden="true">
                  Qualité vidéo
                </span>
                <Seg
                  label="Qualité vidéo"
                  shape="pill"
                  options={QUALITIES}
                  value={value('rec', 'quality')}
                  onChange={(quality) => edit('rec', { quality })}
                />
                <p className={s.help}>
                  Auto : définition de l’écran, jusqu’à 1440p. Le 4K produit des fichiers plus
                  lourds.
                </p>
              </div>
              <div className={s.toggles}>
                {toggle('rec', 'countdown', 'Compte à rebours', 'Trois secondes avant le début')}
                {toggle('rec', 'mirrorCamera', 'Inverser la caméra', 'Effet miroir sur la bulle')}
                {caps?.systemAudio &&
                  toggle(
                    'rec',
                    'systemAudio',
                    'Son de l’ordinateur',
                    'Enregistré avec le micro (vidéos, musique, notifications)',
                  )}
                {caps?.clicks &&
                  toggle(
                    'rec',
                    'highlightClicks',
                    'Surligner les clics',
                    caps.platform === 'darwin'
                      ? 'En mode Écran ou Zone. macOS demande l’autorisation « Surveillance de l’entrée ».'
                      : 'En mode Écran ou Zone : un cercle rouge à chaque clic',
                  )}
                {caps?.clicks &&
                  toggle(
                    'rec',
                    'zoomClicks',
                    'Zoom sur les clics',
                    'En mode Écran ou Zone : des zooms vous sont proposés au montage',
                  )}
                {caps?.desktopIcons &&
                  toggle(
                    'rec',
                    'hideDesktopIcons',
                    'Masquer les icônes du bureau',
                    'Pendant l’enregistrement ; elles reviennent à l’arrêt',
                  )}
              </div>
              {saveButtons('rec')}
            </Section>
            <Section id="h-keys" title="Raccourcis clavier">
              <div className={s.keys}>
                <div className={s.keyRow}>
                  <span>Démarrer / arrêter</span>
                  <KbdCombo keys={window.sargo?.shortcuts.record.keys ?? []} />
                </div>
                <div className={s.keyRow}>
                  <span>Ajouter un repère (pendant l’enregistrement)</span>
                  <KbdCombo keys={window.sargo?.shortcuts.marker.keys ?? []} />
                </div>
                <div className={s.keyRow}>
                  <span>Capture d’écran</span>
                  <KbdCombo keys={window.sargo?.shortcuts.capture.keys ?? []} />
                </div>
                <div className={s.keyRow}>
                  <span>Rechercher</span>
                  <KbdCombo keys={[modKey(), 'K']} />
                </div>
              </div>
            </Section>
          </>
        )}

        {tab === 'sous-titres' && (
          <>
            <Section
              id="h-cap"
              title="Sous-titres"
              lead="Transcription sur cet ordinateur, sans envoyer l’audio."
            >
              <div className={s.toggles}>
                {toggle(
                  'cap',
                  'autoTranscribe',
                  'Générer automatiquement',
                  'Dès la fin de l’enregistrement, une fois le modèle installé',
                )}
              </div>
              <div className={s.field}>
                <span className={s.fieldLabel} id="l-lang">
                  Langue parlée
                </span>
                <div className={s.chips} role="group" aria-labelledby="l-lang">
                  <Chip
                    pressed={value('cap', 'transcriptionLanguage') === null}
                    onClick={() => edit('cap', { transcriptionLanguage: null })}
                  >
                    Détecter
                  </Chip>
                  {Object.entries(LANGUAGES).map(([code, name]) => (
                    <Chip
                      key={code}
                      pressed={value('cap', 'transcriptionLanguage') === code}
                      onClick={() => edit('cap', { transcriptionLanguage: code })}
                    >
                      {name}
                    </Chip>
                  ))}
                </div>
              </div>
              {saveButtons('cap')}
            </Section>
            <ModelSection />
          </>
        )}

        {tab === 'donnees' && (
          <>
            <StorageSection />
            <Section
              id="h-ret"
              title="Conservation"
              lead="Les vidéos archivées passent à la corbeille après ce délai, puis sont effacées 30 jours plus tard."
            >
              <Seg
                label="Conservation des vidéos archivées"
                shape="pill"
                options={RETENTIONS}
                value={value('ret', 'archiveRetention')}
                onChange={(archiveRetention) => edit('ret', { archiveRetention })}
                className={s.seg}
              />
              {saveButtons('ret')}
            </Section>
          </>
        )}

        {tab === 'a-propos' && <AboutSections />}
      </Tabs>

      {saved && (
        <div role="status" className={s.toast}>
          <IconCheck size={14} strokeWidth={2.5} />
          Modifications enregistrées
        </div>
      )}
    </div>
  )
}

type BoolKey =
  | 'checkUpdates'
  | 'countdown'
  | 'systemAudio'
  | 'highlightClicks'
  | 'zoomClicks'
  | 'hideDesktopIcons'
  | 'mirrorCamera'
  | 'autoTranscribe'

function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead?: string
  children?: ReactNode
}) {
  return (
    <section aria-labelledby={id} className={s.section}>
      <div className={s.head}>
        <h2 id={id} className={s.h2}>
          {title}
        </h2>
        {lead && <p className={s.lead}>{lead}</p>}
      </div>
      {children}
    </section>
  )
}

function ShareFolderSection({ folder }: { folder: string | null }) {
  const choose = async () => {
    const picked = await window.sargo.share.chooseFolder()
    if (picked) await saveSettings({ shareFolder: picked }).catch(() => undefined)
  }
  return (
    <Section
      id="h-share"
      title="Dossier de partage"
      lead="Dossier synchronisé (OneDrive, Google Drive, Dropbox, iCloud…) où « Envoyer vers mon dossier de partage » copie vos vidéos."
    >
      {folder ? (
        <div className={s.path} title={folder}>
          <IconFolder size={16} />
          <span className={s.pathText}>{folder}</span>
        </div>
      ) : (
        <p className={s.help}>Aucun dossier choisi.</p>
      )}
      <div className={s.buttons}>
        <Button size="sm" shape="pill" onClick={() => void choose()}>
          {folder ? 'Changer de dossier…' : 'Choisir un dossier…'}
        </Button>
        {folder && (
          <Button
            size="sm"
            shape="pill"
            variant="ghost"
            onClick={() => void saveSettings({ shareFolder: null }).catch(() => undefined)}
          >
            Retirer
          </Button>
        )}
      </div>
    </Section>
  )
}

function ModelSection() {
  const model = useModel()
  const [confirm, setConfirm] = useState(false)
  const size = formatBytes(model?.total ?? 0)
  const remove = async () => {
    setConfirm(false)
    try {
      await api('transcription.removeModel')
      toast('Modèle de transcription supprimé')
    } catch (err) {
      toast(errorMessage(err))
    }
  }
  return (
    <Section
      id="h-model"
      title="Modèle de transcription"
      lead="Whisper, téléchargé une seule fois puis utilisé hors connexion."
    >
      {model?.state === 'downloading' ? (
        <>
          <span className={`${s.stat} sc-num`}>
            Téléchargement : {formatBytes(model.received)} sur {size}
          </span>
          <div
            className={s.progress}
            role="progressbar"
            aria-label="Téléchargement du modèle"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round((model.received / Math.max(1, model.total)) * 100)}
          >
            <span style={{ width: `${(model.received / Math.max(1, model.total)) * 100}%` }} />
          </div>
          <div className={s.buttons}>
            <Button
              size="sm"
              shape="pill"
              variant="ghost"
              onClick={() => void api('transcription.cancelDownload')}
            >
              Annuler le téléchargement
            </Button>
          </div>
        </>
      ) : model?.state === 'ready' ? (
        <>
          <span className={`${s.stat} sc-num`}>Installé · {size}</span>
          <div className={s.buttons}>
            <Button size="sm" shape="pill" variant="danger-ghost" onClick={() => setConfirm(true)}>
              Supprimer le modèle…
            </Button>
          </div>
        </>
      ) : (
        <>
          <span className={`${s.stat} sc-num`}>
            {model?.error ?? `Non installé · ${size} à télécharger`}
          </span>
          <div className={s.buttons}>
            <Button
              size="sm"
              shape="pill"
              onClick={() => void api('transcription.downloadModel').catch(() => undefined)}
            >
              Télécharger le modèle
            </Button>
          </div>
        </>
      )}
      <Dialog
        open={confirm}
        onClose={() => setConfirm(false)}
        role="alertdialog"
        tone="danger"
        title="Supprimer le modèle de transcription ?"
        description={`Les sous-titres déjà créés sont conservés. Il faudra retélécharger le modèle (${size}) pour transcrire de nouvelles vidéos.`}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirm(false)}>
              Annuler
            </Button>
            <Button variant="danger" onClick={() => void remove()}>
              Supprimer
            </Button>
          </>
        }
      />
    </Section>
  )
}

function StorageSection() {
  const storage = useAsync(() => api('app.storage'), [])
  const about = useAsync(() => api('app.about'), [])
  const info = storage.data
  return (
    <Section id="h-storage" title="Stockage" lead="Vos vidéos restent sur cet ordinateur.">
      {about.data && (
        <div className={s.path} title={about.data.videosDir}>
          <IconFolder size={16} />
          <span className={s.pathText}>{about.data.videosDir}</span>
        </div>
      )}
      {info && (
        <span className={`${s.stat} sc-num`}>
          {formatBytes(info.bytes)} utilisés · {info.videos} {info.videos > 1 ? 'vidéos' : 'vidéo'}
        </span>
      )}
      <div className={s.buttons}>
        <Button size="sm" shape="pill" onClick={() => void api('app.openVideosFolder')}>
          Ouvrir le dossier
        </Button>
      </div>
    </Section>
  )
}

function AboutSections() {
  const about = useAsync(() => api('app.about'), [])
  const update = useUpdates()
  const busy = update.state === 'checking' || update.state === 'downloading'
  return (
    <>
      <Section id="h-about" title="Sargo Clip">
        <div className={s.about}>
          <span className={s.logo} aria-hidden="true" />
          <span className={s.aboutText}>
            <span className="sc-num">Version {about.data?.version ?? '…'}</span>
            <span className={s.help}>
              Application libre et gratuite, publiée par Sargo Digital sous licence Apache 2.0.
            </span>
            <span className={s.help}>
              {BRAND_CREDIT} ·{' '}
              <a href={DOWNLOAD_URL} target="_blank" rel="noreferrer" className={s.link}>
                {BRAND_CTA}
              </a>
            </span>
          </span>
        </div>
      </Section>
      <Section id="h-update" title="Mises à jour">
        <p
          className={s.status}
          role="status"
          data-tone={update.state === 'error' ? 'error' : undefined}
        >
          {updateLabel(update)}
        </p>
        <div className={s.buttons}>
          {update.state === 'ready' ? (
            <Button
              size="sm"
              shape="pill"
              variant="primary"
              onClick={() => void api('updates.install')}
            >
              Redémarrer et installer
            </Button>
          ) : update.state === 'unsupported' ? (
            <Button size="sm" shape="pill" onClick={() => void api('app.openSource')}>
              Ouvrir la page du projet
            </Button>
          ) : (
            <Button
              size="sm"
              shape="pill"
              disabled={busy}
              onClick={() => void checkForUpdates().catch(() => undefined)}
            >
              Rechercher une mise à jour
            </Button>
          )}
        </div>
      </Section>
      <Section
        id="h-licences"
        title="Licences et code source"
        lead="Sargo Clip s’appuie sur des logiciels libres, dont Electron, FFmpeg (licence GPL) et ONNX Runtime. Le code source de l’application et celui de FFmpeg sont disponibles."
      >
        <div className={s.buttons}>
          <Button size="sm" shape="pill" onClick={() => void api('app.openLicenses')}>
            Voir les licences
          </Button>
          <Button size="sm" shape="pill" variant="ghost" onClick={() => void api('app.openSource')}>
            Code source
          </Button>
        </div>
      </Section>
      <Section
        id="h-privacy"
        title="Confidentialité"
        lead="Aucun compte, aucune statistique d’utilisation. Vos vidéos, transcriptions et réglages restent sur cet ordinateur. Internet sert uniquement à télécharger le modèle de transcription (si vous l’acceptez) et à rechercher les mises à jour (désactivable)."
      />
    </>
  )
}
