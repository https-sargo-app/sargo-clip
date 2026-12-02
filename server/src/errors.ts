/** Erreur métier renvoyée telle quelle au client (message en français, prêt à afficher). */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
  }
}

export const notFound = (what = 'Élément') => new ApiError(404, 'not_found', `${what} introuvable.`)
export const forbidden = () =>
  new ApiError(403, 'forbidden', 'Vous n’avez pas accès à cet élément.')
export const badRequest = (message: string) => new ApiError(400, 'bad_request', message)
export const unauthorized = () =>
  new ApiError(401, 'unauthorized', 'Votre session a expiré. Connectez-vous à nouveau.')
