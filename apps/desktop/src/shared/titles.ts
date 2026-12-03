const dateFmt = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' })
const timeFmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' })

/** Titre par défaut d'une vidéo : « Enregistrement du 2 déc. à 17:42 ». */
export function recordingTitle(date: Date | string): string {
  const d = new Date(date)
  return `Enregistrement du ${dateFmt.format(d)} à ${timeFmt.format(d)}`
}
