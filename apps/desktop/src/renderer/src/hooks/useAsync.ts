import { useCallback, useEffect, useRef, useState } from 'react'
import { create } from 'zustand'
import { errorMessage } from '../api'

/** Compteur global : incrémenté après une modification pour rafraîchir les listes. */
const useDataVersion = create<{ version: number }>(() => ({ version: 0 }))
export const refreshData = () => useDataVersion.setState((s) => ({ version: s.version + 1 }))

export interface AsyncState<T> {
  data: T | undefined
  error: string | null
  loading: boolean
  reload: () => void
  /** Mise à jour locale immédiate (optimiste). */
  setData: (update: (prev: T | undefined) => T | undefined) => void
}

/** Charge une donnée et la recharge quand `deps` ou la version globale changent. */
export function useAsync<T>(load: () => Promise<T>, deps: readonly unknown[]): AsyncState<T> {
  const version = useDataVersion((s) => s.version)
  const [data, setDataState] = useState<T | undefined>(undefined)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [tick, setTick] = useState(0)
  const loadRef = useRef(load)
  useEffect(() => {
    loadRef.current = load
  })

  useEffect(() => {
    let alive = true
    loadRef.current().then(
      (value) => {
        if (!alive) return
        setDataState(value)
        setError(null)
        setLoading(false)
      },
      (err: unknown) => {
        if (!alive) return
        setError(errorMessage(err))
        setLoading(false)
      },
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dépendances fournies par l'appelant
  }, [...deps, version, tick])

  const reload = useCallback(() => setTick((n) => n + 1), [])
  const setData = useCallback(
    (update: (prev: T | undefined) => T | undefined) => setDataState(update),
    [],
  )
  return { data, error, loading, reload, setData }
}
