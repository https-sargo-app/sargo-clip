import { useEffect, useState } from 'react'

/** Niveau RMS → nombre de barres allumées (0 à `bars`), échelle en décibels. */
export function levelToBars(rms: number, bars: number): number {
  if (rms <= 0) return 0
  const db = 20 * Math.log10(rms) // ≈ -60 (silence) à 0 (saturation)
  const ratio = Math.min(1, Math.max(0, (db + 60) / 60))
  return Math.round(ratio * bars)
}

/**
 * Vumètre du micro choisi (lanceur, écran 18). Le flux n'est ouvert que si `enabled`
 * (autorisation accordée), pour ne pas déclencher la demande système sans explication.
 */
export function useMicLevel(
  deviceId: string | null,
  noiseSuppression: boolean,
  enabled: boolean,
  bars = 20,
): { level: number; error: boolean } {
  const [level, setLevel] = useState(0)
  const [error, setError] = useState(false)
  const active = enabled && deviceId !== 'none'

  useEffect(() => {
    if (!active) return
    let stream: MediaStream | null = null
    let ctx: AudioContext | null = null
    let raf = 0
    let cancelled = false
    navigator.mediaDevices
      .getUserMedia({
        audio: {
          ...(deviceId ? { deviceId: { exact: deviceId } } : {}),
          noiseSuppression,
          echoCancellation: true,
        },
        video: false,
      })
      .then((s) => {
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop())
          return
        }
        stream = s
        setError(false)
        ctx = new AudioContext()
        void ctx.resume()
        const analyser = ctx.createAnalyser()
        analyser.fftSize = 1024
        ctx.createMediaStreamSource(s).connect(analyser)
        const data = new Float32Array(analyser.fftSize)
        let lastPaint = 0
        let shown = 0
        const loop = (t: number) => {
          raf = requestAnimationFrame(loop)
          if (t - lastPaint < 80) return
          lastPaint = t
          analyser.getFloatTimeDomainData(data)
          let sum = 0
          for (const v of data) sum += v * v
          // Retombée progressive (une barre par image) : le vumètre ne clignote pas.
          shown = Math.max(levelToBars(Math.sqrt(sum / data.length), bars), shown - 1)
          setLevel(shown)
        }
        raf = requestAnimationFrame(loop)
      })
      .catch(() => !cancelled && setError(true))
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      stream?.getTracks().forEach((t) => t.stop())
      void ctx?.close()
    }
  }, [active, deviceId, noiseSuppression, bars])

  return { level: active ? level : 0, error }
}
