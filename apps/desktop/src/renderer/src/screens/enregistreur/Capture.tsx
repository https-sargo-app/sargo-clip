import { useEffect } from 'react'
import { CaptureEngine } from '../../capture/engine'

/** Fenêtre cachée : capture et MediaRecorder. Aucune interface. */
export function Capture() {
  useEffect(() => {
    const api = window.sargo
    const engine = new CaptureEngine({
      ready: api.capture.ready,
      chunk: api.capture.chunk,
      stopped: api.capture.stopped,
      failed: api.capture.failed,
      sourceEnded: () => void api.recorder.command('stop'),
    })
    return api.capture.onCommand((command) => void engine.handle(command))
  }, [])
  return null
}
