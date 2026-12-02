# Sargo Clip — dossier de transfert vers Claude Code

Enregistreur vidéo de bureau (Windows + macOS) développé par Sargo Digital : enregistrer son écran et sa caméra, obtenir transcription et sous-titres, partager un lien.

## Contenu

| Dossier                          | Contenu                                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                      | Consignes pour Claude Code : pile technique (Electron + React + TypeScript), arborescence, règles. |
| `docs/CAHIER_DES_CHARGES.md`     | Fonctions, inventaire des 18 écrans + landing, modèle de données, exigences.                       |
| `docs/PLAN.md`                   | Développement en 6 étapes, avec critère « fini quand ».                                            |
| `docs/QUESTIONS_OUVERTES.md`     | Décisions à prendre avant certaines étapes.                                                        |
| `design/app/`                    | Maquette d'origine de l'application (écrans 1 à 9).                                                |
| `design/ecrans-complementaires/` | Écrans 10 à 18 conçus pour combler les manques.                                                    |
| `design/landing/`                | Landing page de téléchargement.                                                                    |
| `design/tokens.json`             | Couleurs, typographie, rayons, hauteurs, ombres relevés dans les maquettes.                        |

## Démarrer avec Claude Code

1. Décompresser l'archive et ouvrir un terminal dans le dossier `sargo-clip`.
2. `git init && git add . && git commit -m "Dossier de départ Sargo Clip"`
3. Lancer `claude` puis, par exemple :
   > Lis CLAUDE.md et docs/, puis réalise l'étape 0 du plan.

## À propos des maquettes

Les fichiers `.dc.html` viennent de l'outil de design de Claude. Ils servent de **spécification** (mesures, textes, états, données d'exemple) et ne s'affichent pas correctement seuls dans un navigateur. Les versions interactives restent consultables en ligne :

- Application (écrans 1–9) : https://claude.ai/artifact/NkXm2vXJRP6YwohZSeum5M
- Écrans complémentaires (10–18) : https://claude.ai/artifact/XNNLBjsqg1ogscazatgjxb
- Landing page : https://claude.ai/artifact/XjFQYe56P3yonPHorHRePT

Toutes les données qu'elles contiennent (noms, clients, montants) sont fictives.

## Développement

Prérequis : Node 22.12+ et pnpm 10 (`corepack enable`).

```bash
pnpm install
pnpm --filter @sargo/server services   # PostgreSQL + stockage S3 (Docker)
cp server/.env.example server/.env
pnpm --filter @sargo/server dev        # API sur http://localhost:3000
pnpm catalogue      # catalogue des composants dans le navigateur (http://localhost:5180)
pnpm dev            # application de bureau Electron (ouvre le lanceur)
pnpm check          # tokens, formatage, lint, types, tests unitaires
pnpm e2e            # Playwright : catalogue (navigateur) + application Electron
```

- L'application démarre dans la barre des menus (macOS) ou la zone de notification (Windows) et ouvre le lanceur. Raccourci global : ⌥⇧R (macOS) / Ctrl+Maj+R (Windows).
- Les vidéos sont enregistrées dans `Vidéos/Sargo Clip` (MP4 H.264/AAC). La prise en cours est écrite au fil de l'eau dans `Vidéos/Sargo Clip/.en-cours` (WebM).
- Au premier lancement, Electron télécharge son binaire (le paquet `electron` n'a plus de script d'installation).
- L'application de bureau parle à l'API indiquée par `SARGO_API_URL` (par défaut `http://localhost:3000`). Déploiement auto-hébergé : voir `deploy/README.md`.
- Les tests d'intégration du serveur et `pnpm e2e` utilisent les services de `server/compose.dev.yml` (base et compartiment jetables) ; `pnpm --filter @sargo/server build` avant `pnpm e2e`.
- Sous Linux sans écran, préfixer `pnpm e2e` par `xvfb-run -a`.
- `design/tokens.json` est la source des couleurs, rayons, hauteurs et ombres : `pnpm tokens` régénère `packages/ui/src/tokens.css`. Les valeurs présentes dans les maquettes mais absentes de `tokens.json` sont isolées dans `packages/ui/tokens.extra.json`.

| Dossier           | Rôle                                                                                                                                                                              | État                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `packages/ui`     | Tokens + 16 composants (Button, Field, Tabs, Seg, Select, Chip, Switch, Card, Avatar, Pill, Badge, Kbd, Dialog, Popover, Menu, Sidebar) et page catalogue                         | Étape 0 ✔                                   |
| `apps/desktop`    | Electron : lanceur et enregistrement (écrans 18, 2), connexion (14), bibliothèque (1), page vidéo (3), accueil (7), espaces (11, 17), historique (12), archives et corbeille (15) | Étapes 1–2 — à valider sur Windows et macOS |
| `apps/web-viewer` | Page client (écran 6)                                                                                                                                                             | Socle — étape 3                             |
| `server`          | API Fastify : comptes, vidéos (envoi par parties, lecture signée), dossiers, espaces, historique ; PostgreSQL + S3                                                                | Étape 2 ✔                                   |
| `web/landing`     | Landing page                                                                                                                                                                      | Socle — étape 5                             |
