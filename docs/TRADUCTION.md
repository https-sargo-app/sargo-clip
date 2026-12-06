# Traduction de l'interface

**English:** [TRANSLATION.md](TRANSLATION.md)

Sargo Clip est traduit dans une quarantaine de langues. Le **français est la langue source** :
tous les textes sont écrits d'abord en français, puis traduits.

Les traductions ont été rédigées sans relecture par des locuteurs natifs. Si une traduction
vous semble maladroite ou fausse, proposez une correction (ticket ou pull request) : c'est
la meilleure façon d'aider le projet.

## Où sont les textes

- `apps/desktop/src/shared/i18n/messages/<langue>/<espace>.ts` : un fichier par espace de
  noms (écran ou zone de l'application) et par langue. `fr/` est la source.
- `apps/desktop/src/shared/i18n/locales.ts` : langues proposées (nom dans la langue, sens
  d'écriture).
- `apps/desktop/src/shared/i18n/index.ts` : `t()`, chargement des langues, formats de dates
  et de nombres.

## Écrire du code traduisible

```ts
import { t } from '../../shared/i18n' // chemin relatif selon le fichier

t('lanceur.enregistrer') // « Enregistrer »
t('video.renommee', { title }) // « « {title} » renommée »
t('bibliotheque.nbVideos', { count: 3 }) // pluriel : « 3 vidéos »
```

Règles :

1. **Jamais de texte visible en dur** : libellés, `aria-label`, `title`, `placeholder`,
   messages d'erreur montrés à l'utilisateur, toasts, textes des menus et des notifications
   du processus principal, texte incrusté dans les vidéos ou les images.
2. **Jamais d'appel à `t()` au chargement d'un module** (constante de premier niveau) : la
   langue n'est connue qu'au démarrage. Utiliser une fonction ou calculer au rendu.
3. **Des phrases entières**, avec des variables `{nom}` : l'ordre des mots change d'une langue
   à l'autre. Pas de morceaux de phrase concaténés.
4. **Pluriels** : un message `{ one: '{count} vidéo', other: '{count} vidéos' }` et
   `t(clé, { count })`. Chaque langue fournit ses propres catégories (`zero`, `one`, `two`,
   `few`, `many`, `other` selon la langue).
5. **Dates, nombres, tailles** : `dateFormat()`, `numberFormat()`, `relativeTimeFormat()`,
   `listFormat()` de `shared/i18n` (jamais `'fr-FR'` en dur). Tri et casse : `compareText()`,
   `lowerText()`, `upperText()`.
6. Ne pas traduire : « Sargo Clip », « Sargo Digital », les noms de fichiers, les commentaires,
   les journaux destinés aux développeurs.

## Ajouter ou corriger un texte

1. Ajouter la clé dans `messages/fr/<espace>.ts`.
2. L'ajouter dans **toutes** les autres langues : TypeScript refuse un catalogue incomplet, et
   `i18n.test.ts` vérifie les clés, les variables `{…}` et les formes de pluriel de chaque
   langue.

## Langue de l'application

Réglages › Général › Langue : « Langue de l'ordinateur » (par défaut) ou une langue au choix.
Le changement s'applique au redémarrage. Les tests de bout en bout tournent en français
(`SARGO_E2E`) ; `SARGO_LOCALE=en` force une autre langue.
