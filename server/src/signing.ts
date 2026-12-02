import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * Liens de lecture signés : la balise <video> ne peut pas envoyer d'en-tête
 * Authorization, l'accès est donc porté par une signature HMAC à durée limitée.
 */
export type MediaKind = 'video' | 'thumbnail'

const payload = (kind: MediaKind, id: string, exp: number) => `${kind}:${id}:${exp}`

export function signMedia(secret: string, kind: MediaKind, id: string, exp: number): string {
  return createHmac('sha256', secret)
    .update(payload(kind, id, exp))
    .digest('base64url')
}

export function verifyMedia(
  secret: string,
  kind: MediaKind,
  id: string,
  exp: number,
  sig: string,
  now = Date.now(),
): boolean {
  if (!Number.isFinite(exp) || exp * 1000 < now) return false
  const expected = Buffer.from(signMedia(secret, kind, id, exp))
  const given = Buffer.from(sig)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

export function mediaUrl(
  base: string,
  secret: string,
  kind: MediaKind,
  id: string,
  ttlSeconds: number,
  now = Date.now(),
): { url: string; exp: number } {
  const exp = Math.floor(now / 1000) + ttlSeconds
  const path = kind === 'video' ? 'videos' : 'thumbnails'
  const sig = signMedia(secret, kind, id, exp)
  return { url: `${base.replace(/\/$/, '')}/media/${path}/${id}?exp=${exp}&sig=${sig}`, exp }
}
