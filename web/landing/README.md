# Landing page de Sargo Clip

Site statique de téléchargement : HTML, CSS et un petit module TypeScript, construits par Vite.
Structure décrite dans `docs/DECISIONS.md` (5 déc. 2026) ; maquette d'origine :
`design/landing/Landing.dc.html`. Aucun framework, aucun service en ligne : les polices (Inter, Space
Grotesk, JetBrains Mono) sont servies par le site lui-même.

| Page                                | Contenu                                                   |
| ----------------------------------- | --------------------------------------------------------- |
| `index.html`                        | Landing, formulaire et téléchargement                     |
| `politique-de-confidentialite.html` | Politique de confidentialité                              |
| `mentions-legales.html`             | Mentions légales (bloc « À compléter par Sargo Digital ») |
| `<langue>/index.html` (généré)      | Landing traduite : `en/`, `es/`, `ar/`… (voir ci-dessous) |

## Langues

La page française (`index.html`) est la source. Au build, `i18n/pages.ts` génère une page par
langue traduite, `<langue>/index.html` (fichiers ignorés par git), à partir de
`i18n/<langue>.json` :

- `page` : texte français de chaque élément (espaces normalisés, balises comprises) → traduction.
  Les balises et les commentaires `<!-- si:… -->` doivent être repris à l'identique ;
- `textes` : messages écrits par le script (`src/textes.ts`).

Un texte français modifié ou ajouté sans traduction fait échouer le build, avec la liste des
textes à reprendre. Le pied de page propose toutes les langues ; la page française renvoie le
visiteur vers la langue de son navigateur (l'anglais à défaut), sauf s'il a déjà choisi une
langue. Les langues sont celles de l'application (`apps/desktop/src/shared/i18n/locales.ts`) ;
l'arabe, l'hébreu et le persan sont écrits de droite à gauche. Les pages légales restent en
français.

Les traductions n'ont pas été relues par des locuteurs natifs : les corrections sont les
bienvenues (voir `docs/TRADUCTION.md`).

## Développer et construire

```sh
pnpm --filter @sargo/landing dev       # http://localhost:5183
pnpm --filter @sargo/landing build     # → web/landing/dist
pnpm --filter @sargo/landing preview   # sert dist/ sur http://localhost:5182
```

Tests (Playwright, projet `landing` : construit puis sert le site) :

```sh
npx playwright test --project landing
```

## Réglages

- **Liens de téléchargement** : `src/config.ts`, seul endroit où figurent les adresses
  (GitHub Releases, `latest`, installateurs `Sargo-Clip-Setup.exe` et `Sargo-Clip.dmg`). Les pages
  HTML y font référence par `__RELEASES_URL__`, `__REPO_URL__` et `__ISSUES_URL__`, remplacés au
  build.
- **Téléchargement : direct ou avec formulaire** : variable `VITE_LEAD_ENDPOINT`, lue au moment
  du build (voir `.env.example`).
  - vide (par défaut, version en ligne actuelle) : **téléchargement direct**, sans formulaire ni
    coordonnées demandées. Les variantes sont délimitées dans `index.html` par
    `<!-- si:direct -->…<!-- /si:direct -->` et `<!-- si:formulaire -->…<!-- /si:formulaire -->` ;
    le build ne garde que celle du mode choisi ;
  - renseignée : **formulaire avant téléchargement**. Les coordonnées partent en `POST` JSON
    (`prenom`, `nom`, `email`, `entreprise`, `telephone`, `consentement`, `systeme`) vers cette
    adresse, puis le téléchargement démarre, même si l'envoi échoue (délai maximal 2,5 s). L'outil
    doit accepter les requêtes du domaine du site (CORS).

  ```sh
  VITE_LEAD_ENDPOINT=https://exemple.fr/leads pnpm --filter @sargo/landing build
  ```

- **Pages légales** : compléter le bloc « À compléter par Sargo Digital » de
  `mentions-legales.html` et la durée de conservation dans `politique-de-confidentialite.html`.
  Avec `VITE_PAGES_LEGALES=0`, le site est construit sans ces deux pages et sans aucun lien vers
  elles (éléments marqués `data-legal` : colonne « Légal » et lien « Contact » du pied de page,
  lien sous le formulaire). C'est le cas de la version en ligne tant que les textes manquent.

## Mettre en ligne

En ligne sur **GitHub Pages** : https://https-sargo-app.github.io/sargo-clip/. Le workflow
`.github/workflows/landing.yml` reconstruit et publie le site à chaque modification de
`web/landing` fusionnée sur `main` (ou par Actions › Landing page › Run workflow). Réglages par
variables du dépôt (Settings › Secrets and variables › Actions › Variables) :

- `LEAD_ENDPOINT` : adresse du formulaire (vide : rien n'est envoyé) ;
- `LANDING_PAGES_LEGALES` : `1` pour publier les pages légales (par défaut `0`).

Ailleurs : `dist/` est un site statique autonome, construit avec des chemins relatifs
(`base: './'`) ; il se dépose tel quel sur n'importe quel hébergeur statique, à la racine d'un
domaine ou dans un sous-dossier, sans règle de réécriture.
