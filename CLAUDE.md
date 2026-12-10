# CLAUDE.md — Sargo Clip

Sargo Clip est un enregistreur vidéo de bureau (Windows + macOS) développé par **Sargo Digital** :
on enregistre son écran et sa caméra, et l'on retrouve ses vidéos dans une bibliothèque locale.
C'est une **application open source (Apache 2.0), 100 % locale** : aucun serveur, aucun compte,
les vidéos restent sur l'ordinateur (décision du 2 déc. 2026, voir `docs/DECISIONS.md`).
Elle est distribuée **gratuitement** depuis la landing page.

Lis d'abord `README.fr.md` (version française de `README.md`), puis `docs/DECISIONS.md` (prime sur le reste), `docs/CAHIER_DES_CHARGES.md` et `docs/PLAN.md`.

## Pile technique (décidée)

- **Application de bureau** : Electron + React + TypeScript, bundler Vite (`electron-vite`), packaging `electron-builder` (`.exe` NSIS pour Windows, `.dmg` signé + notarisé pour macOS).
- **UI** : React 18, CSS Modules ou Tailwind configuré avec les tokens de `design/tokens.json` (pas d'autre palette).
- **État** : Zustand côté renderer ; IPC typé entre `main` et `renderer` via `preload` (`contextIsolation: true`, `nodeIntegration: false`).
- **Capture** : `desktopCapturer` + `navigator.mediaDevices.getUserMedia` (écran, caméra, micro), `MediaRecorder` → WebM, transcodage MP4 avec `ffmpeg` (binaire embarqué via `ffmpeg-static`).
- **Données** : bibliothèque locale gérée par le processus principal (`apps/desktop/src/main/library.ts`) — fichiers MP4 dans `Vidéos/Sargo Clip`, index JSON dans le profil de l'application, lecture par le protocole `sargo-media://`. **Pas de serveur pour les vidéos : elles ne quittent jamais l'ordinateur.** Seule exception réseau avec le modèle de transcription et les mises à jour : le compte demandé après deux vidéos (décision du 7 déc. 2026, `apps/desktop/src/main/compte.ts`).
- **Licence** : Apache 2.0 (`LICENSE`, `NOTICE`) ; licences tierces dans `docs/LICENCES-TIERS.md` (FFmpeg est en GPL).
- **Landing page** : site statique séparé dans `web/landing/` (Vite + React ou HTML simple), formulaire relié au CRM.

## Arborescence cible

```
apps/desktop/        Electron (main/, preload/, renderer/, shared/)
web/landing/         Landing page de téléchargement
packages/ui/         Composants partagés (Button, Field, Tabs, Seg, Chip, Card, Avatar, Pill, Badge…)
design/              Maquettes de référence — NE PAS modifier
docs/                Cahier des charges, plan, questions ouvertes
```

## Les maquettes (`design/`)

- Ce sont des fichiers `.dc.html` exportés de l'outil de design de Claude. Ils **ne s'ouvrent pas tels quels** dans un navigateur : ils utilisent un mini-moteur de gabarits (`{{ valeur }}`, `<sc-for>`, `<sc-if>`, classe `Component extends DCLogic` avec `renderVals()`).
- Lis-les comme une **spécification exacte** : le HTML/CSS inline donne les mesures, couleurs, textes et états ; le bloc `<script type="text/x-dc">` en bas donne les données d'exemple et le comportement (état, filtres, bascules).
- Chaque écran a son `canvas.json` (titre et numéro de l'écran).
- Reproduis les écrans **au pixel près** : mêmes hauteurs (boutons 32/40/44 px), rayons (8/10/12/16/999 px), police Inter 400/500, interlignes, ombres.
- Les textes de l'interface sont **en français**, à reprendre mot pour mot.

## Langue

- Ce que GitHub affiche sur la page du dépôt s'écrit **en anglais** : titres de commit et de pull request, noms de branches, fichiers à la racine, workflows (`.github/workflows/`).
- Les commentaires du code et les docs internes (`docs/`) restent en français ; les textes de l'interface suivent `docs/TRADUCTION.md`.

## Règles de travail

- Commence par `packages/ui` (composants de base fidèles aux maquettes) avant les écrans.
- Un écran = une route du renderer, nommée comme dans `docs/CAHIER_DES_CHARGES.md`.
- Accessibilité : vrais `<button>`, `<a>`, `<label>` ; `aria-label` sur les boutons icône ; focus visible (`outline: 2px solid #0A0A0A`) ; contraste ≥ 4,5:1.
- Aucune donnée d'exemple des maquettes (noms, clients, factures, chiffres) ne doit partir en production : ce sont des données fictives.
- Ne jamais utiliser les logos de marques tierces (Windows, Apple, Google, Microsoft, Loom…).
- Tests : Vitest pour la logique, Playwright (mode Electron) pour les parcours clés : enregistrer → convertir → retrouver dans la bibliothèque → lire.
- Aucune dépendance à un service en ligne : tout doit fonctionner hors connexion (le compte se crée en ligne une fois, puis sa preuve est contrôlée hors connexion).
- Avant d'implémenter un point listé dans `docs/QUESTIONS_OUVERTES.md`, demande la décision.
