# Translating the interface

**Français :** [TRADUCTION.md](TRADUCTION.md) (the French version prevails if they differ)

Sargo Clip is translated into about forty languages. **French is the source language**: every
text is written in French first, then translated.

The translations were written without review by native speakers. If a translation seems
clumsy or wrong to you, please suggest a fix (issue or pull request): it is the best way to
help the project. You can write in English or in French.

## Where the texts are

- `apps/desktop/src/shared/i18n/messages/<language>/<namespace>.ts`: one file per namespace
  (screen or area of the application) and per language. `fr/` is the source.
- `apps/desktop/src/shared/i18n/locales.ts`: available languages (name in the language
  itself, writing direction).
- `apps/desktop/src/shared/i18n/index.ts`: `t()`, language loading, date and number formats.
- `web/landing/i18n/<language>.json`: the landing page (see `web/landing/README.md`).

To fix a translation, change only the text between quotes. Keep the variables in braces
(`{count}`, `{title}`…) exactly as they are; they can move inside the sentence.

## Writing translatable code

```ts
import { t } from '../../shared/i18n' // relative path depending on the file

t('lanceur.enregistrer') // "Enregistrer" (Record)
t('video.renommee', { title }) // "« {title} » renommée" ("{title}" renamed)
t('bibliotheque.nbVideos', { count: 3 }) // plural: "3 vidéos"
```

Rules:

1. **No hard-coded visible text**: labels, `aria-label`, `title`, `placeholder`, error
   messages shown to the user, toasts, menu and notification texts from the main process,
   text burned into videos or images.
2. **No call to `t()` when a module loads** (top-level constant): the language is only known
   at startup. Use a function or compute it at render time.
3. **Whole sentences**, with `{name}` variables: word order changes from one language to
   another. No concatenated sentence fragments.
4. **Plurals**: a message `{ one: '{count} vidéo', other: '{count} vidéos' }` and
   `t(key, { count })`. Each language provides its own categories (`zero`, `one`, `two`,
   `few`, `many`, `other` depending on the language).
5. **Dates, numbers, sizes**: `dateFormat()`, `numberFormat()`, `relativeTimeFormat()`,
   `listFormat()` from `shared/i18n` (never a hard-coded `'fr-FR'`). Sorting and case:
   `compareText()`, `lowerText()`, `upperText()`.
6. Do not translate: "Sargo Clip", "Sargo Digital", file names, code comments, logs meant
   for developers.

## Adding or fixing a text

1. Add the key in `messages/fr/<namespace>.ts`.
2. Add it in **every** other language: TypeScript rejects an incomplete catalog, and
   `i18n.test.ts` checks the keys, the `{…}` variables and the plural forms of each
   language.

## Application language

Settings › General › Language: "Computer language" (default) or a chosen language. The change
applies after a restart. End-to-end tests run in French (`SARGO_E2E`); `SARGO_LOCALE=en`
forces another language.
