import { Chip, IconImage, Seg, Switch } from '@sargo/ui'
import type { CSSProperties } from 'react'
import {
  BACKDROP_COLORS,
  BACKDROP_GRADIENTS,
  BACKDROP_IMAGES,
  gradientOf,
  imageOf,
  PADDING_MAX,
  RADIUS_MAX,
  type BackdropFill,
  type BackdropSettings,
} from '../../../../shared/backdrop'
import type { RecordingMode } from '../../../../shared/recorder'
import type { VideoQuality } from '../../../../shared/settings'
import { fillBackground } from '../../capture/backdropImages'
import { useCapabilities } from '../../hooks/useCapabilities'
import { saveSettings, useSettings } from '../../settings/useSettings'
import s from './Lanceur.module.css'

export const QUALITIES: { value: VideoQuality; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: '720', label: '720p' },
  { value: '1080', label: '1080p' },
  { value: '4k', label: '4K' },
]

/** Fond CSS d'un remplissage (aperçu et pastilles). */
const fillCss = (fill: BackdropFill) => fillBackground(fill, 'var(--sc-color-surface-muted)')

/** Résumé du fond choisi, rappelé dans le menu « … ». */
export function backdropSummary(fill: BackdropFill): string {
  if (fill.kind === 'gradient') return gradientOf(fill.id).label
  if (fill.kind === 'preset') return imageOf(fill.id).label
  if (fill.kind === 'color') return 'Couleur'
  if (fill.kind === 'image') return 'Image'
  return 'Aucun'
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
      <span className={s.sheetTitle}>Fond</span>
      {!applies && (
        <p className={s.text}>
          Le fond s’affiche derrière une fenêtre ou une zone enregistrée, dans une vidéo au format
          16:9.
        </p>
      )}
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

      <div role="group" aria-label="Fond" className={s.chips}>
        <Chip
          size="sm"
          pressed={fill.kind === 'none'}
          onClick={() => set({ fill: { kind: 'none' } })}
        >
          Aucun
        </Chip>
        <Chip
          size="sm"
          pressed={fill.kind === 'image'}
          icon={<IconImage size={14} />}
          onClick={() => void api.backdrop.pickImage()}
        >
          Image…
        </Chip>
      </div>
      <div role="group" aria-label="Images" className={s.swatches}>
        {BACKDROP_IMAGES.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'preset', id: g.value }) }}
            aria-label={`Image ${g.label.toLowerCase()}`}
            aria-pressed={fill.kind === 'preset' && fill.id === g.value}
            onClick={() => set({ fill: { kind: 'preset', id: g.value } })}
          />
        ))}
      </div>
      <div role="group" aria-label="Dégradés" className={s.swatches}>
        {BACKDROP_GRADIENTS.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'gradient', id: g.value }) }}
            aria-label={`Dégradé ${g.label.toLowerCase()}`}
            aria-pressed={fill.kind === 'gradient' && fill.id === g.value}
            onClick={() => set({ fill: { kind: 'gradient', id: g.value } })}
          />
        ))}
      </div>
      <div role="group" aria-label="Couleurs" className={s.swatches}>
        {BACKDROP_COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            className={s.swatch}
            style={{ background: c.value }}
            aria-label={`Fond ${c.label.toLowerCase()}`}
            aria-pressed={fill.kind === 'color' && fill.color === c.value}
            onClick={() => set({ fill: { kind: 'color', color: c.value } })}
          />
        ))}
        <label className={s.swatchCustom} data-pressed={customColor !== null}>
          <span className={s.visuallyHidden}>Couleur libre</span>
          <input
            type="color"
            value={customColor ?? '#2563EB'}
            onChange={(e) => set({ fill: { kind: 'color', color: e.target.value.toUpperCase() } })}
          />
        </label>
      </div>

      <label className={s.rangeRow}>
        <span>Marge</span>
        <input
          type="range"
          min={0}
          max={PADDING_MAX}
          step={1}
          value={backdrop.padding}
          onChange={(e) => set({ padding: Number(e.target.value) })}
        />
        <span className={`${s.rangeValue} sc-num`}>{backdrop.padding} %</span>
      </label>
      <label className={s.rangeRow}>
        <span>Coins arrondis</span>
        <input
          type="range"
          min={0}
          max={RADIUS_MAX}
          step={2}
          value={backdrop.radius}
          onChange={(e) => set({ radius: Number(e.target.value) })}
        />
        <span className={`${s.rangeValue} sc-num`}>{backdrop.radius} px</span>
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
      <span className={s.sheetTitle}>Fond d’écran</span>
      <p className={s.text}>
        Affiché sous vos fenêtres tant que Sargo Clip est ouvert, et filmé en mode Écran.
      </p>
      <div role="group" aria-label="Fond d’écran" className={s.chips}>
        <Chip size="sm" pressed={fill.kind === 'none'} onClick={() => set({ kind: 'none' })}>
          Aucun
        </Chip>
      </div>
      <div role="group" aria-label="Images" className={s.swatches}>
        {BACKDROP_IMAGES.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'preset', id: g.value }) }}
            aria-label={`Image ${g.label.toLowerCase()}`}
            aria-pressed={fill.kind === 'preset' && fill.id === g.value}
            onClick={() => set({ kind: 'preset', id: g.value })}
          />
        ))}
      </div>
      <div role="group" aria-label="Dégradés" className={s.swatches}>
        {BACKDROP_GRADIENTS.map((g) => (
          <button
            key={g.value}
            type="button"
            className={s.swatch}
            style={{ background: fillCss({ kind: 'gradient', id: g.value }) }}
            aria-label={`Dégradé ${g.label.toLowerCase()}`}
            aria-pressed={fill.kind === 'gradient' && fill.id === g.value}
            onClick={() => set({ kind: 'gradient', id: g.value })}
          />
        ))}
      </div>
      <div role="group" aria-label="Couleurs" className={s.swatches}>
        {BACKDROP_COLORS.map((c) => (
          <button
            key={c.value}
            type="button"
            className={s.swatch}
            style={{ background: c.value }}
            aria-label={`Fond ${c.label.toLowerCase()}`}
            aria-pressed={fill.kind === 'color' && fill.color === c.value}
            onClick={() => set({ kind: 'color', color: c.value })}
          />
        ))}
        <label className={s.swatchCustom} data-pressed={customColor !== null}>
          <span className={s.visuallyHidden}>Couleur libre</span>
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
      <span className={s.sheetTitle}>Réglages d’enregistrement</span>
      {toggle('countdown', 'Compte à rebours de 3 s')}
      {caps?.systemAudio && toggle('systemAudio', 'Son de l’ordinateur')}
      {caps?.clicks && toggle('highlightClicks', 'Surligner les clics')}
      {caps?.clicks && toggle('zoomClicks', 'Zoom sur les clics')}
      {caps?.clicks && settings.zoomClicks && (
        <p className={s.text}>Les zooms vous sont proposés au montage de la vidéo.</p>
      )}
      {caps?.clicks && clicksIgnored && (
        <p className={s.text}>Les clics sont suivis en mode Écran ou Zone.</p>
      )}
      {caps?.clicks && clicksOn && caps.platform === 'darwin' && (
        <p className={s.text}>
          macOS demande l’autorisation « Surveillance de l’entrée » au premier enregistrement
          (Réglages Système › Confidentialité et sécurité).
        </p>
      )}
      {caps?.desktopIcons && toggle('hideDesktopIcons', 'Masquer les icônes du bureau')}
      <div className={s.field}>
        <span className={s.fieldLabel} aria-hidden="true">
          Qualité vidéo
        </span>
        <Seg
          label="Qualité vidéo"
          shape="pill"
          options={QUALITIES}
          value={settings.quality}
          onChange={(quality) => void saveSettings({ quality })}
        />
      </div>
      <button
        type="button"
        className={s.menuRow}
        onClick={() => void api.window.openRoute('/reglages')}
      >
        Tous les réglages…
      </button>
    </>
  )
}
