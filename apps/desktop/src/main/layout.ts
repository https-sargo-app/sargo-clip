/** Placement des fenêtres flottantes pendant l'enregistrement (écran 2 : en bas à gauche, marge 24 px). */
export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export const EDGE = 24
/** Marge transparente autour du contenu, pour laisser passer les ombres. */
export const SHADOW_PAD = 24
/** Hauteur réservée au-dessus de la bulle pour le sélecteur de taille (top: -44px). */
export const BUBBLE_TOOLBAR = 44
export const CONTROLS_HEIGHT = 48
/** Écart entre la bulle et la barre de contrôle (gap: 12px). */
export const GAP = 12

export function bubbleBounds(workArea: Rect, bubblePx: number): Rect {
  const width = bubblePx + SHADOW_PAD * 2
  const height = bubblePx + BUBBLE_TOOLBAR + SHADOW_PAD * 2
  return {
    x: Math.round(workArea.x + EDGE - SHADOW_PAD),
    y: Math.round(workArea.y + workArea.height - EDGE - bubblePx - BUBBLE_TOOLBAR - SHADOW_PAD),
    width,
    height,
  }
}

/** Rond visible de la bulle dans sa fenêtre (sans la marge des ombres ni le sélecteur de taille). */
export function bubbleFace(windowBounds: Rect): Rect {
  return {
    x: windowBounds.x + SHADOW_PAD,
    y: windowBounds.y + SHADOW_PAD + BUBBLE_TOOLBAR,
    width: windowBounds.width - SHADOW_PAD * 2,
    height: windowBounds.height - SHADOW_PAD * 2 - BUBBLE_TOOLBAR,
  }
}

/** Barre de contrôle à droite de la bulle (ou seule en bas à gauche), alignée en bas. */
export function controlsBounds(workArea: Rect, contentWidth: number, bubble: Rect | null): Rect {
  const left = bubble ? bubble.x + bubble.width - SHADOW_PAD + GAP : workArea.x + EDGE
  return {
    x: Math.round(left - SHADOW_PAD),
    y: Math.round(workArea.y + workArea.height - EDGE - CONTROLS_HEIGHT - SHADOW_PAD),
    width: Math.round(contentWidth + SHADOW_PAD * 2),
    height: CONTROLS_HEIGHT + SHADOW_PAD * 2,
  }
}

export function centered(area: Rect, width: number, height: number): Rect {
  return {
    x: Math.round(area.x + (area.width - width) / 2),
    y: Math.round(area.y + (area.height - height) / 2),
    width: Math.round(width),
    height: Math.round(height),
  }
}

/**
 * Lanceur sous l'icône de la barre des menus (macOS, en haut) ou au-dessus de la zone
 * de notification (Windows, en bas), sans déborder de la zone de travail.
 */
export function launcherBounds(
  workArea: Rect,
  width: number,
  height: number,
  trayIcon: Rect | null,
): Rect {
  const margin = 8
  const h = Math.min(height, workArea.height - margin * 2)
  if (!trayIcon || trayIcon.width === 0) {
    return { x: workArea.x + workArea.width - width - EDGE, y: workArea.y + EDGE, width, height: h }
  }
  const iconCenter = trayIcon.x + trayIcon.width / 2
  const x = Math.min(
    Math.max(Math.round(iconCenter - width / 2), workArea.x + margin),
    workArea.x + workArea.width - width - margin,
  )
  const below = trayIcon.y < workArea.y + workArea.height / 2
  const y = below
    ? Math.max(trayIcon.y + trayIcon.height + 4, workArea.y + margin)
    : Math.min(trayIcon.y - h - 4, workArea.y + workArea.height - h - margin)
  return { x, y, width, height: h }
}

/** Barre de lancement : centre horizontal et bord bas (marge des ombres comprise), en DIP. */
export interface BarAnchor {
  centerX: number
  bottom: number
}

/** Écart entre la barre et le bas de la zone de travail. */
export const BAR_MARGIN = 32

/** Barre centrée en bas de l'écran (au-dessus du Dock ou de la barre des tâches). */
export function defaultBarAnchor(workArea: Rect): BarAnchor {
  return {
    centerX: Math.round(workArea.x + workArea.width / 2),
    bottom: Math.round(workArea.y + workArea.height - BAR_MARGIN + SHADOW_PAD),
  }
}

/**
 * Fenêtre de la barre : elle grandit vers le haut (menus ouverts) autour de son ancre,
 * sans sortir de l'écran (la marge transparente des ombres peut déborder).
 */
export function barBounds(anchor: BarAnchor, width: number, height: number, area: Rect): Rect {
  const w = Math.round(width)
  const h = Math.round(Math.min(height, area.height + SHADOW_PAD * 2))
  const minX = area.x - SHADOW_PAD
  const maxX = area.x + area.width + SHADOW_PAD - w
  const minY = area.y - SHADOW_PAD
  const maxY = area.y + area.height + SHADOW_PAD - h
  return {
    x: Math.round(Math.min(Math.max(anchor.centerX - w / 2, minX), Math.max(minX, maxX))),
    y: Math.round(Math.min(Math.max(anchor.bottom - h, minY), Math.max(minY, maxY))),
    width: w,
    height: h,
  }
}
