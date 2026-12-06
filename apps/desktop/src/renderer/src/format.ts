/** Textes dérivés des dates et durées, dans la langue de l'interface. */

import { relativeTimeFormat, t } from '../../shared/i18n'

export { recordingTitle } from '../../shared/titles'

/** « à l’instant », « il y a 5 min », « il y a 2 h », « il y a 3 j ». */
export function timeAgo(iso: string, now: number = Date.now()): string {
  const s = Math.round((now - new Date(iso).getTime()) / 1000)
  if (s < 60) return t('coquille.aLInstant')
  const relFmt = relativeTimeFormat({ numeric: 'always', style: 'short' })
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
      return t('coquille.erreurAutorisations')
    case 'NotFoundError':
    case 'OverconstrainedError':
      return t('coquille.erreurIntrouvable')
    case 'NotReadableError':
    case 'AbortError':
      return t('coquille.erreurOccupe')
    default:
      return t('coquille.erreurDemarrage')
  }
}
