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
/**
 * Hauteur réservée sous la bulle pour son panneau (écart de 6 px, puis curseur de taille et
 * rangée des formes : 88 px), affiché au survol.
 */
export const BUBBLE_TOOLBAR = 94
/** Largeur du panneau de la bulle : la fenêtre n'est jamais plus étroite. */
export const BUBBLE_TOOLBAR_WIDTH = 208
export const CONTROLS_HEIGHT = 48
/** Écart entre la bulle et la barre de contrôle (gap: 12px). */
export const GAP = 12

export interface Size {
  width: number
  height: number
}

/**
 * Fenêtre de la bulle à sa création (lot Studio) : visage à gauche de la zone (marge 24 px),
 * centré en hauteur avec son panneau, qui est dessous.
 */
export function bubbleBounds(workArea: Rect, face: Size): Rect {
  const content = Math.max(face.width, BUBBLE_TOOLBAR_WIDTH)
  const width = content + SHADOW_PAD * 2
  const height = face.height + BUBBLE_TOOLBAR + SHADOW_PAD * 2
  const block = face.height + BUBBLE_TOOLBAR
  return {
    x: Math.round(workArea.x + EDGE - SHADOW_PAD - (content - face.width) / 2),
    y: Math.round(workArea.y + Math.max(EDGE, (workArea.height - block) / 2) - SHADOW_PAD),
    width,
    height,
  }
}

/** Visage de la bulle dans sa fenêtre : centré en haut, sous la marge des ombres. */
export function bubbleFace(windowBounds: Rect, face: Size): Rect {
  return {
    x: windowBounds.x + (windowBounds.width - face.width) / 2,
    y: windowBounds.y + SHADOW_PAD,
    width: face.width,
    height: face.height,
  }
}

/**
 * Nouvelle taille de la fenêtre de la bulle (réglages ouverts, autre taille) : le haut et
 * le centre restent en place, donc le visage ne bouge pas ; le panneau grandit vers le bas.
 */
export function bubbleFitBounds(current: Rect, size: Size, area?: Rect): Rect {
  const width = Math.round(size.width)
  const height = Math.round(size.height)
  let x = Math.round(current.x + current.width / 2 - width / 2)
  let y = current.y
  // Bulle et panneau gardés dans l'écran, à la même marge qu'à l'ouverture (ombres comprises).
  if (area) {
    const m = EDGE - SHADOW_PAD
    x = Math.min(Math.max(x, area.x + m), area.x + area.width - width - m)
    y = Math.min(Math.max(y, area.y + m), area.y + area.height - height - m)
  }
  return { x, y, width, height }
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

/** Aperçu du mode Caméra seule : pastille au-dessus, bouton « Plein écran » en dessous. */
export const CAMERA_STAGE_TOP = 36
export const CAMERA_STAGE_BOTTOM = 44
/** Hauteur gardée libre en bas pour la barre d'enregistrement. */
const CAMERA_STAGE_BAR_SPACE = 136

/**
 * Grand aperçu de la caméra (mode Caméra seule) : image 16:9, la moitié de la largeur de
 * l'écran (960 px au plus), centrée au-dessus de la barre.
 */
export function cameraStageBounds(workArea: Rect): Rect {
  const video = Math.round(Math.min(960, workArea.width * 0.5))
  const videoHeight = Math.round((video * 9) / 16)
  const block = videoHeight + CAMERA_STAGE_TOP + CAMERA_STAGE_BOTTOM
  const free = workArea.height - CAMERA_STAGE_BAR_SPACE
  return {
    x: Math.round(workArea.x + (workArea.width - video) / 2 - SHADOW_PAD),
    y: Math.round(workArea.y + Math.max(EDGE, (free - block) / 2) - SHADOW_PAD),
    width: video + SHADOW_PAD * 2,
    height: block + SHADOW_PAD * 2,
  }
}

/**
 * Repère de la fenêtre choisie (mode Fenêtre) : contour juste autour de la fenêtre, et
 * marge en haut pour le nom, à cheval sur le bord supérieur.
 */
export const WINDOW_MARK_PAD = 8
export const WINDOW_MARK_TOP = 22

export function windowMarkBounds(window: Rect): Rect {
  return {
    x: Math.round(window.x - WINDOW_MARK_PAD),
    y: Math.round(window.y - WINDOW_MARK_TOP),
    width: Math.round(window.width + WINDOW_MARK_PAD * 2),
    height: Math.round(window.height + WINDOW_MARK_TOP + WINDOW_MARK_PAD),
  }
}

export const sameRect = (a: Rect, b: Rect) =>
  a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height
