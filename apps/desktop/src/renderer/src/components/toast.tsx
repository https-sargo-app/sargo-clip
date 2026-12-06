import { Button } from '@sargo/ui'
import { create } from 'zustand'
import { t } from '../../../shared/i18n'
import s from './toast.module.css'

interface ToastState {
  text: string | null
  undo: (() => void) | null
  id: number
}

const useToast = create<ToastState>(() => ({ text: null, undo: null, id: 0 }))
let timer: ReturnType<typeof setTimeout> | null = null

/** Message éphémère (4 s), avec « Annuler » facultatif (Main.dc.html). */
export function toast(text: string, undo?: () => void) {
  if (timer) clearTimeout(timer)
  useToast.setState((s) => ({ text, undo: undo ?? null, id: s.id + 1 }))
  timer = setTimeout(() => useToast.setState({ text: null, undo: null }), 4000)
}

export function Toaster() {
  const { text, undo } = useToast()
  if (!text) return null
  return (
    <div role="status" className={s.toast}>
      {text}
      {undo && (
        <Button
          size="sm"
          className={s.undo}
          onClick={() => {
            undo()
            useToast.setState({ text: null, undo: null })
          }}
        >
          {t('composants.annulerToast')}
        </Button>
      )}
    </div>
  )
}
