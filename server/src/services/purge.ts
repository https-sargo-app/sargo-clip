import type { AppContext } from '../context.js'
import { deleteVideos } from '../routes/videos.js'

/** Durée de conservation dans la corbeille (CAHIER_DES_CHARGES.md §3). */
export const TRASH_DAYS = 30
/** Envois abandonnés : supprimés au bout de 7 jours. */
export const STALE_UPLOAD_DAYS = 7

/** Vide la corbeille (plus de 30 jours) et les envois abandonnés. Renvoie le nombre supprimé. */
export async function purge(ctx: AppContext, now = new Date()): Promise<number> {
  const trashLimit = new Date(now.getTime() - TRASH_DAYS * 86_400_000)
  const uploadLimit = new Date(now.getTime() - STALE_UPLOAD_DAYS * 86_400_000)
  const victims = await ctx.db
    .selectFrom('videos')
    .selectAll()
    .where((eb) =>
      eb.or([
        eb('trashed_at', '<', trashLimit),
        eb.and([eb('status', '=', 'uploading'), eb('updated_at', '<', uploadLimit)]),
      ]),
    )
    .limit(200)
    .execute()
  if (victims.length > 0) await deleteVideos(ctx, victims)
  return victims.length
}
