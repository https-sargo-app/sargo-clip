import type fr from './messages/fr'

/** Formes d'un message au pluriel (catégories CLDR) ; `other` est toujours fournie. */
export interface PluralMessage {
  zero?: string
  one?: string
  two?: string
  few?: string
  many?: string
  other: string
}

export type Message = string | PluralMessage

type Source = typeof fr

/**
 * Forme d'un catalogue : mêmes espaces de noms et mêmes clés que le français. Un texte simple
 * reste un texte ; un pluriel reste un pluriel (avec les catégories de la langue).
 */
export type Catalog = {
  [N in keyof Source]: {
    [K in keyof Source[N]]: Source[N][K] extends string ? string : PluralMessage
  }
}

/** Clé d'un texte : « espace.clé ». */
export type Key = {
  [N in keyof Source]: `${N & string}.${keyof Source[N] & string}`
}[keyof Source]

export type Params = Record<string, string | number>
