# Sargo Clip — dossier de transfert vers Claude Code

**English:** [README.md](README.md)

Enregistreur vidéo de bureau (Windows + macOS), open source et 100 % local, développé par Sargo Digital : enregistrer son écran et sa caméra, retrouver ses vidéos dans une bibliothèque sur son ordinateur.

**Télécharger :** [dernière version](https://github.com/https-sargo-app/sargo-clip/releases/latest) (Windows, macOS, Linux) · **Site :** https://https-sargo-app.github.io/sargo-clip/

Ce que GitHub affiche sur la page du dépôt est en anglais : titres de commit et de pull request, noms de branches, fichiers à la racine et workflows. Les commentaires du code et les docs internes de [`docs/`](docs/README.md) sont en français.

## Contenu

| Dossier                          | Contenu                                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                      | Consignes pour Claude Code : pile technique (Electron + React + TypeScript), arborescence, règles. |
| `docs/CAHIER_DES_CHARGES.md`     | Fonctions, inventaire des 18 écrans + landing, modèle de données, exigences.                       |
| `docs/PLAN.md`                   | Développement en 6 étapes, avec critère « fini quand ».                                            |
| `docs/QUESTIONS_OUVERTES.md`     | Décisions à prendre avant certaines étapes.                                                        |
| `docs/TRADUCTION.md`             | Traduction de l'interface, et comment proposer une correction.                                     |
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
pnpm dev            # application de bureau (barre des menus / zone de notification + lanceur)
pnpm catalogue      # catalogue des composants dans le navigateur (http://localhost:5180)
pnpm check          # tokens, formatage, lint, types, tests unitaires
pnpm e2e            # Playwright : catalogue, landing (navigateur) + application Electron
```

Installateurs (sur le système visé ; sans signature si les variables `CSC_LINK`… ne sont pas définies) :

```bash
pnpm --filter @sargo/desktop package:win     # release/<version>/Sargo-Clip-Setup.exe
pnpm --filter @sargo/desktop package:mac     # Sargo-Clip.dmg (+ .zip pour les mises à jour)
pnpm --filter @sargo/desktop package:linux   # Sargo-Clip.AppImage
```

Publication : changer `version` dans `apps/desktop/package.json` et fusionner sur `main`, puis lancer **Actions › Release › Run workflow** (ou pousser l'étiquette `v<version>`). Le workflow `.github/workflows/release.yml` crée un brouillon de version GitHub avec les trois installateurs ; le relire puis cliquer sur « Publish release » (l'étiquette est alors créée). Les notes de version, en français et en anglais, sont dans `.github/notes-de-version.md`.

Transcription réelle (lente, à la demande) : le test `e2e/whisper-reel.spec.ts` transcrit une vidéo parlée de plus de 6 minutes avec le vrai modèle.

```bash
SARGO_WHISPER_MODEL=/chemin/whisper-small SARGO_WHISPER_AUDIO=/chemin/parole.wav pnpm exec playwright test --project whisper
```

- Application **100 % locale** : aucun serveur ni compte. Les vidéos sont enregistrées dans `Vidéos/Sargo Clip` (MP4 H.264/AAC) ; l'index de la bibliothèque, les miniatures et les réglages sont dans le profil de l'application.
- Raccourcis globaux :
  - ⌥⇧R (macOS) / Ctrl+Maj+R (Windows) : enregistrer ;
  - ⌥⇧1–4 / Ctrl+Maj+1–4 : ouvrir la barre sur un mode (Écran, Fenêtre, Zone, Caméra seule) ;
  - ⌥⇧S / Ctrl+Maj+S : capture d'écran ;
  - ⌥⇧M / Ctrl+Maj+M : ajouter un repère (pendant l'enregistrement seulement) ;
  - ⌘K / Ctrl+K : recherche.
- Enregistreur (versions 1.1 et 1.2) :
  - barre de lancement flottante, avec les modes Écran, Fenêtre (fenêtre choisie repérée à l'écran depuis la 1.2.4), Zone et Caméra seule (grand aperçu et plein écran depuis la 1.2.2) ;
  - bulle caméra réglable (taille, forme, filtres, fonds détourés), incrustée dans la vidéo ;
  - notes de l'orateur ;
  - fond 16:9 derrière une fenêtre ou une zone, dont cinq images fournies (version 1.2.1) ;
  - son de l'ordinateur, clics surlignés et icônes du bureau masquées, selon le système ;
  - zooms sur les clics proposés au montage, repères devenant des chapitres.
- Son (version 1.2) : vu-mètre et alerte « Micro muet ? » pendant l'enregistrement, réduction du bruit renforcée, volume harmonisé des fichiers partagés.
- Partage (version 1.2) : vidéo originale ou 720p, verticale 9:16, carrée, GIF de 10 s, audio seul (M4A), avec sous-titres incrustés au choix.

  Détail dans `docs/CAHIER_DES_CHARGES.md` (écran 18) et `docs/DECISIONS.md`.

- Transcription : modèle Whisper small (≈ 250 Mo) téléchargé une fois avec l'accord de l'utilisateur, puis exécuté sur l'ordinateur ; c'est, avec la vérification des mises à jour (GitHub Releases, désactivable dans les Réglages), le seul accès réseau de l'application.
- Au premier lancement, Electron télécharge son binaire (le paquet `electron` n'a plus de script d'installation).
- Sous Linux sans écran, préfixer `pnpm e2e` par `xvfb-run -a`.
- `design/tokens.json` est la source des couleurs, rayons, hauteurs et ombres : `pnpm tokens` régénère `packages/ui/src/tokens.css`. Les valeurs présentes dans les maquettes mais absentes de `tokens.json` sont isolées dans `packages/ui/tokens.extra.json`.

| Dossier        | Rôle                                                                                                                                                                                                                                                                                                  | État                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `packages/ui`  | Tokens + 16 composants (Button, Field, Tabs, Seg, Select, Chip, Switch, Card, Avatar, Pill, Badge, Kbd, Dialog, Popover, Menu, Sidebar) et page catalogue                                                                                                                                             | Étape 0 ✔                                   |
| `apps/desktop` | Electron : lanceur et enregistrement (écrans 18, 2), bibliothèque locale (1), page vidéo (3), accueil (7), historique (12), archives et corbeille (15), partage local, sous-titres (4), montage (5), recherche ⌘K (10), réglages (9), captures annotées (13), mises à jour, installateurs, 40 langues | Étapes 1–5 — à valider sur Windows et macOS |
| `web/landing`  | Landing page de téléchargement (40 langues), mentions légales, politique de confidentialité                                                                                                                                                                                                           | Étape 5 — textes légaux à compléter         |

## Langues

L'application et la landing page sont proposées en 40 langues, dont l'arabe, l'hébreu et le persan, écrits de droite à gauche. Le français est la langue source ; l'application suit la langue de l'ordinateur, ou celle choisie dans Réglages › Général › Langue.

Les traductions n'ont pas encore été relues par des locuteurs natifs. Si une traduction vous semble maladroite ou fausse, proposez une correction (ticket ou pull request) : voir [`docs/TRADUCTION.md`](docs/TRADUCTION.md) pour l'application et [`web/landing/README.md`](web/landing/README.md) pour la landing page.

## Licence

Sargo Clip est un logiciel libre distribué sous la [licence Apache 2.0](LICENSE). Développé par Sargo Digital. Les composants tiers (dont FFmpeg, sous GPL) sont listés dans [`docs/LICENCES-TIERS.md`](docs/LICENCES-TIERS.md).
