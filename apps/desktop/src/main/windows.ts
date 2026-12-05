import {
  BrowserWindow,
  app,
  shell,
  type BrowserWindowConstructorOptions,
  type Display,
  type WebContents,
} from 'electron'
import { join } from 'node:path'
import type { IpcEventChannel, IpcEventContract } from '../shared/ipc'
import { secureWebPreferences } from './window-options'

/** Une fenêtre = une route du renderer (CAHIER_DES_CHARGES.md §2). */
export const ROUTES = {
  main: '/bibliotheque',
  launcher: '/lanceur',
  capture: '/enregistreur/capture',
  countdown: '/enregistreur/compte-a-rebours',
  controls: '/enregistreur/controles',
  bubble: '/enregistreur/bulle',
  ready: '/enregistreur/pret',
  /** Sélection de la zone d'une capture d'écran (écran figé, plein écran). */
  zone: '/capture-zone',
  /** Choix de la zone à enregistrer (écran en direct, voile transparent). */
  recordZone: '/enregistreur/zone',
  /** Contour de la zone pendant l'enregistrement (ne reçoit pas la souris). */
  zoneFrame: '/enregistreur/cadre',
  /** Notes de l'orateur (protégées de la capture, comme la bulle). */
  notes: '/enregistreur/notes',
  /** « Rogner la fin de l'enregistrement » (voile + dialogue, protégés de la capture). */
  trim: '/enregistreur/rogner',
  /** Calque de dessin (protégé : les tracés passent par le compositeur). */
  draw: '/enregistreur/dessin',
  /** Outils de dessin (protégés de la capture). */
  drawTools: '/enregistreur/outils',
  /** Choix des zones à flouter (écran en direct, voile transparent). */
  blurPick: '/enregistreur/flou',
  /** Contour des zones floutées pendant l'enregistrement (ne reçoit pas la souris). */
  blurFrame: '/enregistreur/zones-floutees',
  /** Fond de bureau du studio : sous toutes les fenêtres, filmé en mode Écran. */
  studio: '/enregistreur/fond',
  /** Choix de la fenêtre à enregistrer en la survolant. */
  windowPick: '/enregistreur/fenetres',
  /** Grand aperçu de la caméra avant un enregistrement en mode Caméra seule. */
  cameraStage: '/enregistreur/camera',
  windowMark: '/enregistreur/fenetre-choisie',
} as const

export type WindowKind = keyof typeof ROUTES

/** Fenêtres flottantes sans cadre, au-dessus de tout, sur tous les bureaux. */
const FLOATING: BrowserWindowConstructorOptions = {
  frame: false,
  transparent: true,
  backgroundColor: '#00000000',
  resizable: false,
  maximizable: false,
  minimizable: false,
  fullscreenable: false,
  skipTaskbar: true,
  hasShadow: false,
  alwaysOnTop: true,
}

export class WindowManager {
  private readonly windows = new Map<WindowKind, BrowserWindow>()
  private quitting = false

  constructor(private readonly preload: string) {}

  /**
   * L'application quitte : une fenêtre créée ensuite (par un affichage asynchrone arrivé en
   * retard, comme la bulle caméra à l'ouverture de la barre) est détruite aussitôt. Electron a
   * déjà fermé les fenêtres existantes et attendrait celle-ci indéfiniment.
   */
  startQuitting() {
    this.quitting = true
  }

  get(kind: WindowKind): BrowserWindow | undefined {
    const win = this.windows.get(kind)
    return win && !win.isDestroyed() ? win : undefined
  }

  kindOf(contents: WebContents): WindowKind | undefined {
    for (const [kind, win] of this.windows) {
      if (!win.isDestroyed() && win.webContents === contents) return kind
    }
    return undefined
  }

  isOwn(contents: WebContents): boolean {
    return this.kindOf(contents) !== undefined
  }

  /** Identifiants de capture de nos propres fenêtres (à exclure de « Zone »). */
  ownMediaSourceIds(): Set<string> {
    const ids = new Set<string>()
    for (const win of this.windows.values()) if (!win.isDestroyed()) ids.add(win.getMediaSourceId())
    return ids
  }

  broadcast<C extends IpcEventChannel>(channel: C, ...args: IpcEventContract[C]) {
    for (const win of this.windows.values()) {
      if (!win.isDestroyed()) win.webContents.send(channel, ...args)
    }
  }

  send<C extends IpcEventChannel>(kind: WindowKind, channel: C, ...args: IpcEventContract[C]) {
    this.get(kind)?.webContents.send(channel, ...args)
  }

  close(...kinds: WindowKind[]) {
    for (const kind of kinds) {
      const win = this.get(kind)
      this.windows.delete(kind)
      win?.destroy()
    }
  }

  /** Crée la fenêtre (ou renvoie l'existante) et charge sa route. */
  create(
    kind: WindowKind,
    options: BrowserWindowConstructorOptions & { backgroundThrottling?: boolean },
    /** Route initiale (sinon celle de la fenêtre) : évite une navigation juste après le chargement. */
    route: string = ROUTES[kind],
  ): BrowserWindow {
    const existing = this.get(kind)
    if (existing) return existing
    const { backgroundThrottling, ...rest } = options
    const win = new BrowserWindow({
      show: false,
      title: 'Sargo Clip',
      ...rest,
      webPreferences: secureWebPreferences(
        this.preload,
        backgroundThrottling === undefined ? {} : { backgroundThrottling },
      ),
    })
    this.windows.set(kind, win)
    win.on('closed', () => {
      if (this.windows.get(kind) === win) this.windows.delete(kind)
    })
    if (this.quitting) {
      // Après les appels synchrones de l'appelant (setBounds…), qui restent sans effet.
      setImmediate(() => {
        if (!win.isDestroyed()) win.destroy()
      })
      return win
    }
    guardNavigation(win)
    void loadRoute(win, route)
    return win
  }

  createFloating(
    kind: WindowKind,
    bounds: Electron.Rectangle,
    options: BrowserWindowConstructorOptions & { backgroundThrottling?: boolean } = {},
  ): BrowserWindow {
    const win = this.create(kind, { ...FLOATING, ...bounds, ...options })
    win.setBounds(bounds)
    win.setAlwaysOnTop(true, 'screen-saver')
    if (process.platform !== 'win32') {
      win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true })
    }
    // Aucune fenêtre flottante n'apparaît dans la vidéo (macOS, Windows 10 2004+) : la bulle
    // caméra y est incrustée par le compositeur de la fenêtre de capture.
    win.setContentProtection(true)
    return win
  }
}

/** Charge une route du renderer (serveur Vite en développement, fichier une fois construit). */
export function loadRoute(win: BrowserWindow, route: string): Promise<void> {
  const devUrl = process.env['ELECTRON_RENDERER_URL']
  if (!app.isPackaged && devUrl) return win.loadURL(`${devUrl}#${route}`)
  return win.loadFile(join(__dirname, '../renderer/index.html'), { hash: route })
}

/** Liens externes dans le navigateur, aucune navigation hors de l'application. */
function guardNavigation(win: BrowserWindow) {
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) void shell.openExternal(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (event, url) => {
    const current = win.webContents.getURL()
    const sameDocument = url.split('#')[0] === current.split('#')[0]
    if (!sameDocument) event.preventDefault()
  })
}

/** Affiche une fenêtre dès que son contenu est prêt. */
export function showWhenReady(win: BrowserWindow, { focus = true } = {}) {
  const show = () => (focus ? win.show() : win.showInactive())
  if (win.webContents.isLoading()) win.once('ready-to-show', show)
  else show()
}

export type { Display }
