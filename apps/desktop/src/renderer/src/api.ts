import type { ApiFailure, ApiOperation, ApiOperations } from '../../shared/api-ops'
import { t } from '../../shared/i18n'

/** Erreur d'API côté fenêtre : `message` est prêt à afficher. */
export class ApiError extends Error implements ApiFailure {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
  }
}

/** Appelle l'API via le processus principal ; lève ApiError en cas d'échec. */
export async function api<K extends ApiOperation>(
  op: K,
  ...args: ApiOperations[K]['args']
): Promise<ApiOperations[K]['result']> {
  const res = await window.sargo.call(op, ...args)
  if (!res.ok) throw new ApiError(res.error.status, res.error.code, res.error.message)
  return res.data
}

export const errorMessage = (err: unknown) =>
  err instanceof Error ? err.message : t('coquille.erreurInconnue')
