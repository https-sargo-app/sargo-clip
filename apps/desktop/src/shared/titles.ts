import { dateFormat, t } from './i18n'

/** Titre par défaut d'une vidéo : « Enregistrement du 2 déc. à 17:42 ». */
export function recordingTitle(date: Date | string): string {
  const d = new Date(date)
  return t('commun.titreEnregistrement', {
    date: dateFormat({ day: 'numeric', month: 'short' }).format(d),
    time: dateFormat({ hour: '2-digit', minute: '2-digit' }).format(d),
  })
}
