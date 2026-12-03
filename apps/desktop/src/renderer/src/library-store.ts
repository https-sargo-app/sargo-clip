import { refreshData } from './hooks/useAsync'

let started = false

/** Recharge les listes quand la bibliothèque change (enregistrement terminé, import…). */
export function connectLibrary() {
  if (started || typeof window.sargo === 'undefined') return
  started = true
  window.sargo.library.onChange(() => refreshData())
}

/** « Importer une vidéo » : sélecteur de fichiers ou fichiers déposés. */
export async function importVideos(files?: File[]) {
  const res = files
    ? await window.sargo.library.importFiles(files)
    : await window.sargo.library.pick()
  return res
}
