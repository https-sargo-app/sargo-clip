/**
 * Clics de souris dans tout le système (pour les surligner dans la vidéo), par
 * uiohook-napi. Chargé à la première demande : si le module natif ou l'autorisation
 * manque (macOS : « Surveillance de l'entrée »), les clics ne sont simplement pas surlignés.
 */

export interface MouseEventLike {
  x: number
  y: number
}

export interface HookLike {
  on(event: 'mousedown', listener: (e: MouseEventLike) => void): unknown
  removeListener(event: 'mousedown', listener: (e: MouseEventLike) => void): unknown
  start(): void
  stop(): void
}

export class ClickTracker {
  private hook: HookLike | null = null
  private running = false

  constructor(
    private readonly load: () => HookLike,
    private readonly onClick: (point: MouseEventLike) => void,
  ) {}

  private readonly listener = (e: MouseEventLike) => this.onClick({ x: e.x, y: e.y })

  /** Commence à écouter ; false si l'écoute est impossible sur cet ordinateur. */
  start(): boolean {
    if (this.running) return true
    try {
      this.hook ??= this.load()
      this.hook.on('mousedown', this.listener)
      this.hook.start()
      this.running = true
      return true
    } catch (err) {
      console.warn('Clics non surlignés :', err)
      this.hook?.removeListener('mousedown', this.listener)
      return false
    }
  }

  stop() {
    if (!this.running || !this.hook) return
    this.running = false
    this.hook.removeListener('mousedown', this.listener)
    try {
      this.hook.stop()
    } catch {
      // Déjà arrêté.
    }
  }
}
