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
/** Hauteur réservée au-dessus de la bulle pour sa barre d'outils (taille, réglages, masquer). */
export const BUBBLE_TOOLBAR = 44
/** Largeur de la barre d'outils de la bulle : la fenêtre n'est jamais plus étroite. */
export const BUBBLE_TOOLBAR_WIDTH = 208
export const CONTROLS_HEIGHT = 48
/** Écart entre la bulle et la barre de contrôle (gap: 12px). */
export const GAP = 12

export interface Size {
  width: number
  height: number
}

/**
 * Fenêtre de la bulle à sa création : visage en bas à gauche de la zone (marge 24 px),
 * centré en bas de la fenêtre, sous la barre d'outils.
 */
export function bubbleBounds(workArea: Rect, face: Size): Rect {
  const content = Math.max(face.width, BUBBLE_TOOLBAR_WIDTH)
  const width = content + SHADOW_PAD * 2
  const height = face.height + BUBBLE_TOOLBAR + SHADOW_PAD * 2
  return {
    x: Math.round(workArea.x + EDGE - SHADOW_PAD - (content - face.width) / 2),
    y: Math.round(workArea.y + workArea.height - EDGE + SHADOW_PAD - height),
    width,
    height,
  }
}

/** Visage de la bulle dans sa fenêtre : centré en bas, au-dessus de la marge des ombres. */
export function bubbleFace(windowBounds: Rect, face: Size): Rect {
  return {
    x: windowBounds.x + (windowBounds.width - face.width) / 2,
    y: windowBounds.y + windowBounds.height - SHADOW_PAD - face.height,
    width: face.width,
    height: face.height,
  }
}

/**
 * Nouvelle taille de la fenêtre de la bulle (panneau de réglages ouvert, autre taille) :
 * le bas et le centre restent en place, donc le visage ne bouge pas.
 */
export function bubbleFitBounds(current: Rect, size: Size): Rect {
  const width = Math.round(size.width)
  const height = Math.round(size.height)
  return {
    x: Math.round(current.x + current.width / 2 - width / 2),
    y: current.y + current.height - height,
    width,
    height,
  }
}

/**
 * Barre de contrôle à droite du visage de la bulle (ou seule en bas à gauche), alignée
 * en bas. `face` : visage visible de la bulle (`bubbleFace`), null sans bulle.
 */
export function controlsBounds(workArea: Rect, contentWidth: number, face: Rect | null): Rect {
  const left = face ? face.x + face.width + GAP : workArea.x + EDGE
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

/** Fenêtre des notes de l'orateur : en haut à droite, près de la caméra de l'ordinateur. */
export const NOTES_SIZE: Size = { width: 380, height: 460 }

export function notesBounds(workArea: Rect, size: Size = NOTES_SIZE): Rect {
  const width = Math.min(size.width, workArea.width - EDGE * 2)
  const height = Math.min(size.height, workArea.height - EDGE * 2)
  return {
    x: Math.round(workArea.x + workArea.width - width - EDGE),
    y: Math.round(workArea.y + EDGE),
    width,
    height,
  }
}

/** Distance des outils de dessin au bas de l'écran (maquette : 48 px). */
export const DRAW_TOOLS_BOTTOM = 48

/** Outils de dessin centrés en bas de l'écran ; `width`/`height` incluent la marge des ombres. */
export function drawToolsBounds(workArea: Rect, width: number, height: number): Rect {
  return {
    x: Math.round(workArea.x + (workArea.width - width) / 2),
    y: Math.round(workArea.y + workArea.height - DRAW_TOOLS_BOTTOM + SHADOW_PAD - height),
    width: Math.round(width),
    height: Math.round(height),
  }
}
