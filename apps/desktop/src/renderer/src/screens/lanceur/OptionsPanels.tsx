import { Chip, IconImage, Seg, Switch } from '@sargo/ui'
import type { CSSProperties } from 'react'
import {
  BACKDROP_COLORS,
  BACKDROP_GRADIENTS,
  BACKDROP_IMAGES,
  PADDING_MAX,
  RADIUS_MAX,
  type BackdropFill,
  type BackdropGradient,
  type BackdropImage,
  type BackdropSettings,
} from '../../../../shared/backdrop'
import { t, type Key } from '../../../../shared/i18n'
import type { RecordingMode } from '../../../../shared/recorder'
import type { VideoQuality } from '../../../../shared/settings'
import { fillBackground } from '../../capture/backdropImages'
import { useCapabilities } from '../../hooks/useCapabilities'
import { saveSettings, useSettings } from '../../settings/useSettings'
import s from './Lanceur.module.css'

const qualities = (): { value: VideoQuality; label: string }[] => [
  { value: 'auto', label: t('lanceur.qualiteAuto') },
  { value: '720', label: '720p' },
  { value: '1080', label: '1080p' },
  { value: '4k', label: '4K' },
]

/** Noms des dégradés et des images fournis (résumé), et noms des pastilles. */
const GRADIENT_NAME: Record<BackdropGradient, Key> = {
  craie: 'lanceur.degradeCraie',
  papier: 'lanceur.degradePapier',
  ardoise: 'lanceur.degradeArdoise',
  braise: 'lanceur.degradeBraise',
}
const IMAGE_NAME: Record<BackdropImage, Key> = {
  trame: 'lanceur.imageTrame',
  ciel: 'lanceur.imageCiel',
  acier: 'lanceur.imageAcier',
  peche: 'lanceur.imagePeche',
  nuit: 'lanceur.imageNuit',
}
const GRADIENT_SWATCH: Record<BackdropGradient, Key> = {
  craie: 'lanceur.pastilleDegradeCraie',
  papier: 'lanceur.pastilleDegradePapier',
  ardoise: 'lanceur.pastilleDegradeArdoise',
  braise: 'lanceur.pastilleDegradeBraise',
}
const IMAGE_SWATCH: Record<BackdropImage, Key> = {
  trame: 'lanceur.pastilleImageTrame',
  ciel: 'lanceur.pastilleImageCiel',
  acier: 'lanceur.pastilleImageAcier',
  peche: 'lanceur.pastilleImagePeche',
  nuit: 'lanceur.pastilleImageNuit',
}
const COLOR_SWATCH: Partial<Record<string, Key>> = {
  '#FFFFFF': 'lanceur.pastilleFondBlanc',
  '#E7E7E7': 'lanceur.pastilleFondGris',
  '#0A0A0A': 'lanceur.pastilleFondNoir',
}
const colorSwatch = (c: { value: string; label: string }) => {
  const key = COLOR_SWATCH[c.value]
  return key ? t(key) : c.label
}

/** Fond CSS d'un remplissage (aperçu et pastilles). */
const fillCss = (fill: BackdropFill) => fillBackground(fill, 'var(--sc-color-surface-muted)')

/** Résumé du fond choisi, rappelé dans le menu « … ». */
export function backdropSummary(fill: BackdropFill): string {
  if (fill.kind === 'gradient') return t(GRADIENT_NAME[fill.id])
  if (fill.kind === 'preset') return t(IMAGE_NAME[fill.id])
  if (fill.kind === 'color') return t('lanceur.fondCouleur')
  if (fill.kind === 'image') return t('lanceur.fondImage')
  return t('lanceur.fondAucun')
}

/** Fond derrière une fenêtre ou une zone : dégradés, couleurs, image ; marge et coins. */
export function BackdropPanel({ mode }: { mode: RecordingMode }) {
  const api = window.sargo
  const { settings } = useSettings()
  if (!settings) return null
  const backdrop = settings.backdrop
  const fill = backdrop.fill
  const set = (patch: Partial<BackdropSettings>) =>
    void saveSettings({ backdrop: { ...backdrop, ...patch } })
  const customColor =
    fill.kind === 'color' && !BACKDROP_COLORS.some((c) => c.value === fill.color)
      ? fill.color
      : null
  const applies = mode === 'window' || mode === 'zone'
  // Aperçu : source 16:9 dans une image 16:9 de 296 px de large.
  const previewH = (296 * 9) / 16
  const pad = (backdrop.padding / 100) * previewH

  return (
    <>
      <span className={s.sheetTitle}>{t('lanceur.fond')}</span>
      {!applies && <p className={s.text}>{t('lanceur.fondExplication')}</p>}
      <div
        className={s.backdropPreview}
        aria-hidden="true"
        style={{ background: fillCss(fill), padding: pad } as CSSProperties}
      >
        {fill.kind === 'image' && <IconImage size={18} className={s.backdropPreviewIcon} />}
        <span
          className={s.backdropPreviewSource}
          style={{ borderRadius: (backdrop.radius * previewH) / 1080 }}
        />
      </div>

      <div role="group" aria-label={t('lanceur.fond')} className={s.chips}>
        <Chip
          size="sm"
          pressed={fill.kind === 'none'}
          onClick={() => set({ fill: { kind: 'none' } })}
        >
          {t('lanceur.fondAucun')}
        </Chip>
        <Chip
          size="sm"
          pressed={fill.kind === 'image'}
          icon={<IconImage size={14} />}
          onClick={() => void api.backdrop.pickImage()}
        >
          {t('lanceur.choisirImage')}
        </Chip>
      </div>
      <div role="group" aria-label={t('lanceur.images')} className={s.swatches}>
        {BACKDROP_IMAGES.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'preset', id: g.value }) }}
            aria-label={t(IMAGE_SWATCH[g.value])}
            aria-pressed={fill.kind === 'preset' && fill.id === g.value}
            onClick={() => set({ fill: { kind: 'preset', id: g.value } })}
          />
        ))}
      </div>
      <div role="group" aria-label={t('lanceur.degrades')} className={s.swatches}>
        {BACKDROP_GRADIENTS.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'gradient', id: g.value }) }}
            aria-label={t(GRADIENT_SWATCH[g.value])}
            aria-pressed={fill.kind === 'gradient' && fill.id === g.value}
            onClick={() => set({ fill: { kind: 'gradient', id: g.value } })}
          />
        ))}
      </div>
      <div role="group" aria-label={t('lanceur.couleurs')} className={s.swatches}>
        {BACKDROP_COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            className={s.swatch}
            style={{ background: c.value }}
            aria-label={colorSwatch(c)}
            aria-pressed={fill.kind === 'color' && fill.color === c.value}
            onClick={() => set({ fill: { kind: 'color', color: c.value } })}
          />
        ))}
        <label className={s.swatchCustom} data-pressed={customColor !== null}>
          <span className={s.visuallyHidden}>{t('lanceur.couleurLibre')}</span>
          <input
            type="color"
            value={customColor ?? '#2563EB'}
            onChange={(e) => set({ fill: { kind: 'color', color: e.target.value.toUpperCase() } })}
          />
        </label>
      </div>

      <label className={s.rangeRow}>
        <span>{t('lanceur.marge')}</span>
        <input
          type="range"
          min={0}
          max={PADDING_MAX}
          step={1}
          value={backdrop.padding}
          onChange={(e) => set({ padding: Number(e.target.value) })}
        />
        <span className={`${s.rangeValue} sc-num`}>
          {t('lanceur.pourcentage', { value: backdrop.padding })}
        </span>
      </label>
      <label className={s.rangeRow}>
        <span>{t('lanceur.coinsArrondis')}</span>
        <input
          type="range"
          min={0}
          max={RADIUS_MAX}
          step={2}
          value={backdrop.radius}
          onChange={(e) => set({ radius: Number(e.target.value) })}
        />
        <span className={`${s.rangeValue} sc-num`}>
          {t('lanceur.pixels', { value: backdrop.radius })}
        </span>
      </label>
    </>
  )
}

/**
 * Fond d'écran du studio (lot Studio) : couvre le bureau sous les fenêtres tant que la barre
 * est ouverte, et figure dans la vidéo en mode Écran.
 */
export function StudioPanel() {
  const { settings } = useSettings()
  if (!settings) return null
  const fill = settings.studio
  const set = (studio: BackdropFill) => void saveSettings({ studio })
  const customColor =
    fill.kind === 'color' && !BACKDROP_COLORS.some((c) => c.value === fill.color)
      ? fill.color
      : null
  return (
    <>
      <span className={s.sheetTitle}>{t('lanceur.fondEcran')}</span>
      <p className={s.text}>{t('lanceur.studioExplication')}</p>
      <div role="group" aria-label={t('lanceur.fondEcran')} className={s.chips}>
        <Chip size="sm" pressed={fill.kind === 'none'} onClick={() => set({ kind: 'none' })}>
          {t('lanceur.fondAucun')}
        </Chip>
      </div>
      <div role="group" aria-label={t('lanceur.images')} className={s.swatches}>
        {BACKDROP_IMAGES.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'preset', id: g.value }) }}
            aria-label={t(IMAGE_SWATCH[g.value])}
            aria-pressed={fill.kind === 'preset' && fill.id === g.value}
            onClick={() => set({ kind: 'preset', id: g.value })}
          />
        ))}
      </div>
      <div role="group" aria-label={t('lanceur.degrades')} className={s.swatches}>
        {BACKDROP_GRADIENTS.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'gradient', id: g.value }) }}
            aria-label={t(GRADIENT_SWATCH[g.value])}
            aria-pressed={fill.kind === 'gradient' && fill.id === g.value}
            onClick={() => set({ kind: 'gradient', id: g.value })}
          />
        ))}
      </div>
      <div role="group" aria-label={t('lanceur.couleurs')} className={s.swatches}>
        {BACKDROP_COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            className={s.swatch}
            style={{ background: c.value }}
            aria-label={colorSwatch(c)}
            aria-pressed={fill.kind === 'color' && fill.color === c.value}
            onClick={() => set({ kind: 'color', color: c.value })}
          />
        ))}
        <label className={s.swatchCustom} data-pressed={customColor !== null}>
          <span className={s.visuallyHidden}>{t('lanceur.couleurLibre')}</span>
          <input
            type="color"
            value={customColor ?? '#2563EB'}
            onChange={(e) => set({ kind: 'color', color: e.target.value.toUpperCase() })}
          />
        </label>
      </div>
    </>
  )
}

type SwitchKey = 'countdown' | 'systemAudio' | 'highlightClicks' | 'zoomClicks' | 'hideDesktopIcons'

/** Réglages d'enregistrement : les plus utiles de l'écran 9, sous la main. */
export function RecordingPanel({ mode }: { mode: RecordingMode }) {
  const api = window.sargo
  const { settings } = useSettings()
  const caps = useCapabilities()
  if (!settings) return null
  const toggle = (key: SwitchKey, label: string) => (
    <label className={s.switchRow}>
      <span id={`opt-${key}`}>{label}</span>
      <Switch
        labelledBy={`opt-${key}`}
        checked={settings[key]}
        onCheckedChange={(on) => void saveSettings({ [key]: on })}
      />
    </label>
  )
  const clicksOn = settings.highlightClicks || settings.zoomClicks
  const clicksIgnored = clicksOn && (mode === 'window' || mode === 'cam')
  return (
    <>
      <span className={s.sheetTitle}>{t('lanceur.reglagesEnregistrement')}</span>
      {toggle('countdown', t('lanceur.optionCompteARebours'))}
      {caps?.systemAudio && toggle('systemAudio', t('lanceur.optionSonOrdinateur'))}
      {caps?.clicks && toggle('highlightClicks', t('lanceur.optionSurlignerClics'))}
      {caps?.clicks && toggle('zoomClicks', t('lanceur.optionZoomClics'))}
      {caps?.clicks && settings.zoomClicks && (
        <p className={s.text}>{t('lanceur.zoomsAuMontage')}</p>
      )}
      {caps?.clicks && clicksIgnored && <p className={s.text}>{t('lanceur.clicsSuivis')}</p>}
      {caps?.clicks && clicksOn && caps.platform === 'darwin' && (
        <p className={s.text}>{t('lanceur.macosSurveillanceEntree')}</p>
      )}
      {caps?.desktopIcons && toggle('hideDesktopIcons', t('lanceur.optionMasquerIcones'))}
      <div className={s.field}>
        <span className={s.fieldLabel} aria-hidden="true">
          {t('lanceur.qualiteVideo')}
        </span>
        <Seg
          label={t('lanceur.qualiteVideo')}
          shape="pill"
          options={qualities()}
          value={settings.quality}
          onChange={(quality) => void saveSettings({ quality })}
        />
      </div>
      <button
        type="button"
        className={s.menuRow}
        onClick={() => void api.window.openRoute('/reglages')}
      >
        {t('lanceur.tousLesReglages')}
      </button>
    </>
  )
}
