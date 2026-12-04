import { useEffect } from 'react'
import { PRESET_PREFIX } from '../../../../shared/backdrop'
import { loadPresetImage } from '../../capture/backdropImages'
import { loadBubbleImage } from '../../capture/bubblePreview'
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
      loadImage: (file) =>
        file.startsWith(PRESET_PREFIX) ? loadPresetImage(file) : loadBubbleImage(file),
      preview: api.capture.preview,
      micLevel: api.capture.micLevel,
    })
    const off = api.capture.onCommand((command) => void engine.handle(command))
    api.capture.listening()
    return off
  }, [])
  return null
}
