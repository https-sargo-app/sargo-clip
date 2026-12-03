# Plan de développement — Sargo Clip

Chaque étape se termine par une démo et des tests qui passent. Ne passe pas à l'étape suivante sans validation.

> **Révision du 2 déc. 2026** : application 100 % locale et open source, sans serveur ni comptes. L'étape 2 a été réalisée en local, l'étape 3 est devenue « partage local » (fichier, 720p, dossier synchronisé), l'étape 4 utilise un modèle Whisper local ; l'étape 5 est à redéfinir. Voir `docs/DECISIONS.md`.

## Étape 0 — Socle
- Monorepo (pnpm workspaces) : `apps/desktop`, `apps/web-viewer`, `server`, `web/landing`, `packages/ui`.
- Electron + Vite + React + TypeScript, ESLint/Prettier, Vitest, Playwright.
- `packages/ui` : tokens (`design/tokens.json`) + composants Button, Field, Tabs, Seg, Chip, Switch, Card, Avatar, Pill, Badge, Kbd, Dialog, Popover, Menu, Sidebar.
- **Fini quand** : une page « catalogue » affiche tous les composants, conformes aux maquettes.

## Étape 1 — Enregistrer en local
- Écrans 18 (lanceur), 2 (enregistreur) : sources, caméra, micro, bulle, compte à rebours, pause, arrêt, recommencer.
- Fichier WebM → MP4 (ffmpeg) enregistré localement ; autorisations macOS.
- Raccourcis globaux.
- **Fini quand** : on enregistre 5 min écran + caméra + micro sur Windows et macOS sans désynchronisation.

## Étape 2 — Bibliothèque et lecture (local puis serveur)
- `server/` : comptes (écran 14), espaces de travail, vidéos, envoi par morceaux, stockage S3.
- Écrans 1, 3 (lecteur + onglets), 7, 11, 12, 15, 17.
- **Fini quand** : une vidéo enregistrée apparaît dans la bibliothèque et se lit depuis le serveur.

## Étape 3 — Partage et page client
- Liens de partage, mot de passe, page client web (écran 6), commentaires horodatés, réactions, vues, notifications (écran 8), profil (16).
- **Fini quand** : un client sans compte ouvre le lien, commente à 1:24, l'auteur reçoit la notification.

## Étape 4 — IA et édition
> Révision du 2 déc. 2026 : transcription par Whisper sur l'ordinateur ; résumé, chapitres et assistant IA reportés.
- Transcription, sous-titres (écran 4), résumé, chapitres, mots parasites, silences, montage (écran 5), assistant IA, recherche dans les transcriptions (écran 10).
- **Fini quand** : une vidéo de 6 min a ses sous-titres corrigeables et exportables en `.srt`.

## Étape 5 — Captures, réglages, distribution
> Révision du 3 déc. 2026 : installateurs dans les GitHub Releases, mises à jour par `electron-updater`, formulaire sans outil d'envoi tant que le CRM n'est pas choisi ; « rôles » sans objet (pas de comptes). Signature en attente des certificats (question n° 4).
- Captures annotées (écran 13), réglages complets (écran 9), rôles.
- Installateurs signés, mises à jour automatiques, landing page en ligne avec formulaire relié au CRM.
- **Fini quand** : un inconnu remplit le formulaire, télécharge, installe et enregistre sa première vidéo.
