import type { Os } from './config'

interface NavigatorLike {
  userAgent: string
  platform?: string
  userAgentData?: { platform?: string; mobile?: boolean }
}

/** Système de l'ordinateur du visiteur, ou `null` s'il n'est ni Windows ni macOS (Linux, téléphone…). */
export function detectOs(nav: NavigatorLike): Os | null {
  if (nav.userAgentData?.mobile) return null
  const text = `${nav.userAgentData?.platform ?? ''} ${nav.platform ?? ''} ${nav.userAgent}`
  if (/iPhone|iPad|iPod|Android/i.test(text)) return null
  if (/Mac/i.test(text)) return 'mac'
  if (/Win/i.test(text)) return 'windows'
  return null
}
