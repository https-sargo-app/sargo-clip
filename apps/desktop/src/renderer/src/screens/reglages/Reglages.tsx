import {
  Button,
  Chip,
  Dialog,
  IconCheck,
  IconFolder,
  KbdCombo,
  Seg,
  Select,
  Switch,
  Tabs,
} from '@sargo/ui'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { brandCredit, brandCta, DOWNLOAD_URL } from '../../../../shared/brand'
import { LOCALES, t, type Key, type LocaleSetting } from '../../../../shared/i18n'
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
const TAB_VALUES: Tab[] = ['general', 'enregistrement', 'sous-titres', 'donnees', 'a-propos']
const tabs = (): { value: Tab; label: string }[] => [
  { value: 'general', label: t('reglages.ongletGeneral') },
  { value: 'enregistrement', label: t('reglages.ongletEnregistrement') },
  { value: 'sous-titres', label: t('reglages.ongletSousTitres') },
  { value: 'donnees', label: t('reglages.ongletDonnees') },
  { value: 'a-propos', label: t('reglages.ongletAPropos') },
]

/** Sections enregistrées séparément (boutons « Enregistrer » / « Annuler » de chacune). */
type SectionKey = 'lang' | 'updates' | 'rec' | 'cap' | 'ret'
type Drafts = Partial<Record<SectionKey, Partial<AppSettings>>>

const qualities = (): { value: VideoQuality; label: string }[] => [
  { value: 'auto', label: t('reglages.qualiteAuto') },
  { value: '720', label: '720p' },
  { value: '1080', label: '1080p' },
  { value: '4k', label: '4K' },
]
const retentions = (): { value: ArchiveRetention; label: string }[] => [
  { value: '6', label: t('reglages.conservation6Mois') },
  { value: '12', label: t('reglages.conservation1An') },
  { value: '24', label: t('reglages.conservation2Ans') },
  { value: 'never', label: t('reglages.conservationJamais') },
]
/**
 * Langue de l'interface : celle de l'ordinateur, ou une langue au choix (nom dans sa langue),
 * par ordre alphabétique (alphabet latin, puis les autres écritures).
 */
const byName = new Intl.Collator('en')
const languageOptions = (): { value: LocaleSetting; label: string }[] => [
  { value: 'system', label: t('reglages.langueOrdinateur') },
  ...[...LOCALES]
    .sort((a, b) => byName.compare(a.name, b.name))
    .map((l) => ({ value: l.code, label: l.name })),
]
/** Langues parlées proposées pour la transcription (`LANGUAGES`), traduites au rendu. */
const SPOKEN: Record<string, Key> = {
  fr: 'reglages.langueFr',
  en: 'reglages.langueEn',
  es: 'reglages.langueEs',
  de: 'reglages.langueDe',
  it: 'reglages.langueIt',
  pt: 'reglages.languePt',
  nl: 'reglages.langueNl',
  ar: 'reglages.langueAr',
}
function spokenName(code: string, name: string): string {
  const key = SPOKEN[code]
  return key ? t(key) : name
}
const SAVED_MS = 2200

/** Écran 9 — Réglages (Reglages.dc.html, sans compte ni espace : tout est local). */
export function Reglages() {
  const [params, setParams] = useSearchParams()
  const tab = TAB_VALUES.find((v) => v === params.get('onglet')) ?? 'general'
  const { settings, startLanguage } = useSettings()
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
        {t('reglages.enregistrer')}
      </Button>
      <Button size="sm" shape="pill" variant="ghost" onClick={() => cancel(section)}>
        {t('reglages.annuler')}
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
        <h1 className={s.h1}>{t('reglages.titre')}</h1>
      </div>
      <Tabs
        label={t('reglages.titre')}
        items={tabs()}
        value={tab}
        onChange={(v) => setParams(v === 'general' ? {} : { onglet: v }, { replace: true })}
        panelClassName={s.panel}
      >
        {tab === 'general' && (
          <>
            <Section id="h-lang" title={t('reglages.langue')}>
              <div className={s.field}>
                <Select
                  label={t('reglages.langue')}
                  options={languageOptions()}
                  value={value('lang', 'language')}
                  onChange={(language) => edit('lang', { language })}
                />
                <p className={s.help}>{t('reglages.langueRedemarrage')}</p>
              </div>
              {saveButtons('lang')}
              {startLanguage !== null && settings.language !== startLanguage && (
                <div className={s.buttons}>
                  <Button
                    size="sm"
                    shape="pill"
                    variant="primary"
                    onClick={() => void api('app.relaunch').catch(() => undefined)}
                  >
                    {t('reglages.redemarrerMaintenant')}
                  </Button>
                </div>
              )}
            </Section>
            <ShareFolderSection folder={settings.shareFolder} />
            <Section id="h-maj" title={t('reglages.majTitre')} lead={t('reglages.majLead')}>
              <div className={s.toggles}>
                {toggle(
                  'updates',
                  'checkUpdates',
                  t('reglages.majAuDemarrage'),
                  t('reglages.majAuDemarrageAide'),
                )}
              </div>
              {saveButtons('updates')}
            </Section>
          </>
        )}

        {tab === 'enregistrement' && (
          <>
            <Section id="h-rec" title={t('reglages.recTitre')} lead={t('reglages.recLead')}>
              <div className={s.field}>
                <span className={s.fieldLabel} aria-hidden="true">
                  {t('reglages.qualiteVideo')}
                </span>
                <Seg
                  label={t('reglages.qualiteVideo')}
                  shape="pill"
                  options={qualities()}
                  value={value('rec', 'quality')}
                  onChange={(quality) => edit('rec', { quality })}
                />
                <p className={s.help}>{t('reglages.qualiteAide')}</p>
              </div>
              <div className={s.toggles}>
                {toggle(
                  'rec',
                  'countdown',
                  t('reglages.compteARebours'),
                  t('reglages.compteAReboursAide'),
                )}
                {toggle(
                  'rec',
                  'mirrorCamera',
                  t('reglages.inverserCamera'),
                  t('reglages.inverserCameraAide'),
                )}
                {caps?.systemAudio &&
                  toggle(
                    'rec',
                    'systemAudio',
                    t('reglages.sonOrdinateur'),
                    t('reglages.sonOrdinateurAide'),
                  )}
                {caps?.clicks &&
                  toggle(
                    'rec',
                    'highlightClicks',
                    t('reglages.surlignerClics'),
                    caps.platform === 'darwin'
                      ? t('reglages.surlignerClicsAideMac')
                      : t('reglages.surlignerClicsAide'),
                  )}
                {caps?.clicks &&
                  toggle('rec', 'zoomClicks', t('reglages.zoomClics'), t('reglages.zoomClicsAide'))}
                {caps?.desktopIcons &&
                  toggle(
                    'rec',
                    'hideDesktopIcons',
                    t('reglages.masquerIcones'),
                    t('reglages.masquerIconesAide'),
                  )}
              </div>
              {saveButtons('rec')}
            </Section>
            <Section id="h-keys" title={t('reglages.raccourcisTitre')}>
              <div className={s.keys}>
                <div className={s.keyRow}>
                  <span>{t('reglages.raccourciDemarrer')}</span>
                  <KbdCombo keys={window.sargo?.shortcuts.record.keys ?? []} />
                </div>
                <div className={s.keyRow}>
                  <span>{t('reglages.raccourciRepere')}</span>
                  <KbdCombo keys={window.sargo?.shortcuts.marker.keys ?? []} />
                </div>
                <div className={s.keyRow}>
                  <span>{t('reglages.raccourciCapture')}</span>
                  <KbdCombo keys={window.sargo?.shortcuts.capture.keys ?? []} />
                </div>
                <div className={s.keyRow}>
                  <span>{t('reglages.raccourciRechercher')}</span>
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
              title={t('reglages.sousTitresTitre')}
              lead={t('reglages.sousTitresLead')}
            >
              <div className={s.toggles}>
                {toggle(
                  'cap',
                  'autoTranscribe',
                  t('reglages.genererAuto'),
                  t('reglages.genererAutoAide'),
                )}
              </div>
              <div className={s.field}>
                <span className={s.fieldLabel} id="l-lang">
                  {t('reglages.langueParlee')}
                </span>
                <div className={s.chips} role="group" aria-labelledby="l-lang">
                  <Chip
                    pressed={value('cap', 'transcriptionLanguage') === null}
                    onClick={() => edit('cap', { transcriptionLanguage: null })}
                  >
                    {t('reglages.detecter')}
                  </Chip>
                  {Object.entries(LANGUAGES).map(([code, name]) => (
                    <Chip
                      key={code}
                      pressed={value('cap', 'transcriptionLanguage') === code}
                      onClick={() => edit('cap', { transcriptionLanguage: code })}
                    >
                      {spokenName(code, name)}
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
              title={t('reglages.conservationTitre')}
              lead={t('reglages.conservationLead')}
            >
              <Seg
                label={t('reglages.conservationLabel')}
                shape="pill"
                options={retentions()}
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
          {t('reglages.modificationsEnregistrees')}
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
    <Section id="h-share" title={t('reglages.partageTitre')} lead={t('reglages.partageLead')}>
      {folder ? (
        <div className={s.path} title={folder}>
          <IconFolder size={16} />
          <span className={s.pathText}>{folder}</span>
        </div>
      ) : (
        <p className={s.help}>{t('reglages.aucunDossier')}</p>
      )}
      <div className={s.buttons}>
        <Button size="sm" shape="pill" onClick={() => void choose()}>
          {folder ? t('reglages.changerDossier') : t('reglages.choisirDossier')}
        </Button>
        {folder && (
          <Button
            size="sm"
            shape="pill"
            variant="ghost"
            onClick={() => void saveSettings({ shareFolder: null }).catch(() => undefined)}
          >
            {t('reglages.retirer')}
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
      toast(t('reglages.modeleSupprime'))
    } catch (err) {
      toast(errorMessage(err))
    }
  }
  return (
    <Section id="h-model" title={t('reglages.modeleTitre')} lead={t('reglages.modeleLead')}>
      {model?.state === 'downloading' ? (
        <>
          <span className={`${s.stat} sc-num`}>
            {t('reglages.modeleTelechargement', {
              received: formatBytes(model.received),
              total: size,
            })}
          </span>
          <div
            className={s.progress}
            role="progressbar"
            aria-label={t('reglages.modeleProgression')}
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
              {t('reglages.annulerTelechargement')}
            </Button>
          </div>
        </>
      ) : model?.state === 'ready' ? (
        <>
          <span className={`${s.stat} sc-num`}>{t('reglages.modeleInstalle', { size })}</span>
          <div className={s.buttons}>
            <Button size="sm" shape="pill" variant="danger-ghost" onClick={() => setConfirm(true)}>
              {t('reglages.supprimerModele')}
            </Button>
          </div>
        </>
      ) : (
        <>
          <span className={`${s.stat} sc-num`}>
            {model?.error ?? t('reglages.modeleNonInstalle', { size })}
          </span>
          <div className={s.buttons}>
            <Button
              size="sm"
              shape="pill"
              onClick={() => void api('transcription.downloadModel').catch(() => undefined)}
            >
              {t('reglages.telechargerModele')}
            </Button>
          </div>
        </>
      )}
      <Dialog
        open={confirm}
        onClose={() => setConfirm(false)}
        role="alertdialog"
        tone="danger"
        title={t('reglages.supprimerModeleTitre')}
        description={t('reglages.supprimerModeleTexte', { size })}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirm(false)}>
              {t('reglages.annuler')}
            </Button>
            <Button variant="danger" onClick={() => void remove()}>
              {t('reglages.supprimer')}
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
    <Section id="h-storage" title={t('reglages.stockageTitre')} lead={t('reglages.stockageLead')}>
      {about.data && (
        <div className={s.path} title={about.data.videosDir}>
          <IconFolder size={16} />
          <span className={s.pathText}>{about.data.videosDir}</span>
        </div>
      )}
      {info && (
        <span className={`${s.stat} sc-num`}>
          {t('reglages.stockageUtilise', { size: formatBytes(info.bytes), count: info.videos })}
        </span>
      )}
      <div className={s.buttons}>
        <Button size="sm" shape="pill" onClick={() => void api('app.openVideosFolder')}>
          {t('reglages.ouvrirDossier')}
        </Button>
      </div>
    </Section>
  )
}

function AboutSections() {
  const about = useAsync(() => api('app.about'), [])
  // Version qui demande un compte : la mention « Aucun compte » ne vaut plus.
  const compte = useAsync(() => api('compte.etat'), [])
  const update = useUpdates()
  const busy = update.state === 'checking' || update.state === 'downloading'
  return (
    <>
      <Section id="h-about" title="Sargo Clip">
        <div className={s.about}>
          <span className={s.logo} aria-hidden="true" />
          <span className={s.aboutText}>
            <span className="sc-num">
              {t('reglages.version', { version: about.data?.version ?? '…' })}
            </span>
            <span className={s.help}>{t('reglages.licenceTexte')}</span>
            <span className={s.help}>
              {brandCredit()} ·{' '}
              <a href={DOWNLOAD_URL} target="_blank" rel="noreferrer" className={s.link}>
                {brandCta()}
              </a>
            </span>
          </span>
        </div>
      </Section>
      <Section id="h-update" title={t('reglages.majTitre')}>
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
              {t('reglages.redemarrerInstaller')}
            </Button>
          ) : update.state === 'unsupported' ? (
            <Button size="sm" shape="pill" onClick={() => void api('app.openSource')}>
              {t('reglages.ouvrirPageProjet')}
            </Button>
          ) : (
            <Button
              size="sm"
              shape="pill"
              disabled={busy}
              onClick={() => void checkForUpdates().catch(() => undefined)}
            >
              {t('reglages.rechercherMaj')}
            </Button>
          )}
        </div>
      </Section>
      <Section
        id="h-licences"
        title={t('reglages.licencesTitre')}
        lead={t('reglages.licencesLead')}
      >
        <div className={s.buttons}>
          <Button size="sm" shape="pill" onClick={() => void api('app.openLicenses')}>
            {t('reglages.voirLicences')}
          </Button>
          <Button size="sm" shape="pill" variant="ghost" onClick={() => void api('app.openSource')}>
            {t('reglages.codeSource')}
          </Button>
        </div>
      </Section>
      <Section
        id="h-privacy"
        title={t('reglages.confidentialiteTitre')}
        lead={t(
          compte.data?.requis ? 'compte.confidentialiteReglages' : 'reglages.confidentialiteLead',
        )}
      />
    </>
  )
}
