/** Textes dérivés des dates et durées, en français. */

const relFmt = new Intl.RelativeTimeFormat('fr-FR', { numeric: 'always', style: 'short' })

export { recordingTitle } from '../../shared/titles'

/** « à l’instant », « il y a 5 min », « il y a 2 h », « il y a 3 j ». */
export function timeAgo(iso: string, now: number = Date.now()): string {
  const s = Math.round((now - new Date(iso).getTime()) / 1000)
  if (s < 60) return 'à l’instant'
  if (s < 3600) return relFmt.format(-Math.floor(s / 60), 'minute')
  if (s < 86400) return relFmt.format(-Math.floor(s / 3600), 'hour')
  return relFmt.format(-Math.floor(s / 86400), 'day')
}

/** Messages d'erreur de getUserMedia, compréhensibles. */
export function mediaErrorMessage(err: unknown): string {
  const name = err instanceof DOMException || err instanceof Error ? err.name : ''
  switch (name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Sargo Clip n’a pas accès à l’écran, à la caméra ou au micro. Vérifiez les autorisations.'
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'La caméra ou le micro choisi est introuvable. Choisissez-en un autre.'
    case 'NotReadableError':
    case 'AbortError':
      return 'La caméra ou le micro est déjà utilisé par une autre application.'
    default:
      return 'L’enregistrement n’a pas pu démarrer.'
  }
}
