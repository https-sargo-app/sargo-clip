# Sargo Clip — handoff package for Claude Code

**Français :** [README.fr.md](README.fr.md)

Desktop video recorder (Windows + macOS), open source and 100 % local, developed by Sargo Digital: record your screen and your camera, and find your videos in a library on your computer.

**Download:** [latest release](https://github.com/https-sargo-app/sargo-clip/releases/latest) (Windows, macOS, Linux) · **Website:** https://https-sargo-app.github.io/sargo-clip/en/

What GitHub shows on the repository page is in English: commit and pull request titles, branch names, root-level files and CI workflows. Code comments and the internal docs in [`docs/`](docs/README.md) are in French. This page is the English version of [`README.fr.md`](README.fr.md); the French version prevails if they differ.

## Contents

| Folder                           | Contents                                                                                       |
| -------------------------------- | ---------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                      | Instructions for Claude Code: tech stack (Electron + React + TypeScript), tree, rules.         |
| `docs/CAHIER_DES_CHARGES.md`     | Specification: features, inventory of the 18 screens + landing page, data model, requirements. |
| `docs/PLAN.md`                   | Development in 6 steps, each with a "done when" criterion.                                     |
| `docs/QUESTIONS_OUVERTES.md`     | Decisions to take before some steps.                                                           |
| `docs/TRANSLATION.md`            | How the interface is translated, and how to suggest a fix.                                     |
| `design/app/`                    | Original mockup of the application (screens 1 to 9).                                           |
| `design/ecrans-complementaires/` | Screens 10 to 18, designed to fill the gaps.                                                   |
| `design/landing/`                | Download landing page.                                                                         |
| `design/tokens.json`             | Colors, typography, radii, heights and shadows taken from the mockups.                         |

## Getting started with Claude Code

1. Unzip the archive and open a terminal in the `sargo-clip` folder.
2. `git init && git add . && git commit -m "Sargo Clip starter package"`
3. Run `claude`, then for example:
   > Read CLAUDE.md and docs/, then carry out step 0 of the plan.

## About the mockups

The `.dc.html` files come from Claude's design tool. They serve as a **specification** (measurements, texts, states, sample data) and do not display correctly on their own in a browser. The interactive versions can still be viewed online:

- Application (screens 1–9): https://claude.ai/artifact/NkXm2vXJRP6YwohZSeum5M
- Additional screens (10–18): https://claude.ai/artifact/XNNLBjsqg1ogscazatgjxb
- Landing page: https://claude.ai/artifact/XjFQYe56P3yonPHorHRePT

All the data they contain (names, clients, amounts) is fictitious.

## Development

Requirements: Node 22.12+ and pnpm 10 (`corepack enable`).

```bash
pnpm install
pnpm dev            # desktop app (menu bar / notification area + launcher)
pnpm catalogue      # component catalogue in the browser (http://localhost:5180)
pnpm check          # tokens, formatting, lint, types, unit tests
pnpm e2e            # Playwright: catalogue, landing page (browser) + Electron app
```

Installers (on the target system; unsigned if the `CSC_LINK`… variables are not set):

```bash
pnpm --filter @sargo/desktop package:win     # release/<version>/Sargo-Clip-Setup.exe
pnpm --filter @sargo/desktop package:mac     # Sargo-Clip.dmg (+ .zip for updates)
pnpm --filter @sargo/desktop package:linux   # Sargo-Clip.AppImage
```

Release: change `version` in `apps/desktop/package.json` and merge into `main`, then run **Actions › Release › Run workflow** (or push the `v<version>` tag). The `.github/workflows/release.yml` workflow creates a draft GitHub release with the three installers; review it, then click "Publish release" (this creates the tag). The release notes, in French and English, are in `.github/notes-de-version.md`.

Real transcription (slow, on demand): the `e2e/whisper-reel.spec.ts` test transcribes a spoken video of more than 6 minutes with the real model.

```bash
SARGO_WHISPER_MODEL=/path/whisper-small SARGO_WHISPER_AUDIO=/path/speech.wav pnpm exec playwright test --project whisper
```

- **100 % local** application: no server, no account. Videos are saved in `Videos/Sargo Clip` (MP4 H.264/AAC); the library index, thumbnails and settings are in the application profile.
- Global shortcuts:
  - ⌥⇧R (macOS) / Ctrl+Shift+R (Windows): record;
  - ⌥⇧1–4 / Ctrl+Shift+1–4: open the bar in a mode (Screen, Window, Area, Camera only);
  - ⌥⇧S / Ctrl+Shift+S: screenshot;
  - ⌥⇧M / Ctrl+Shift+M: add a marker (while recording only);
  - ⌘K / Ctrl+K: search.
- Recorder (versions 1.1 and 1.2):
  - floating launch bar, with the Screen, Window (chosen window outlined on screen since 1.2.4), Area and Camera only modes (large preview and full screen since 1.2.2);
  - adjustable camera bubble (size, shape, filters, cut-out backgrounds), embedded in the video;
  - speaker notes;
  - 16:9 background behind a window or an area, including five bundled images (version 1.2.1);
  - computer sound, highlighted clicks and hidden desktop icons, depending on the system;
  - zooms on clicks suggested in the editor, markers turned into chapters.
- Sound (version 1.2): level meter and "Mic muted?" alert while recording, stronger noise reduction, normalized volume of shared files.
- Sharing (version 1.2): original video or 720p, vertical 9:16, square, 10 s GIF, audio only (M4A), with optional burned-in captions.

  Details in `docs/CAHIER_DES_CHARGES.md` (screen 18) and `docs/DECISIONS.md`.

- Transcription: Whisper small model (≈ 250 MB) downloaded once with the user's consent, then run on the computer; together with the update check (GitHub Releases, can be turned off in Settings), it is the application's only network access.
- On first launch, Electron downloads its binary (the `electron` package no longer has an install script).
- On Linux without a display, prefix `pnpm e2e` with `xvfb-run -a`.
- `design/tokens.json` is the source of colors, radii, heights and shadows: `pnpm tokens` regenerates `packages/ui/src/tokens.css`. Values found in the mockups but missing from `tokens.json` are kept separately in `packages/ui/tokens.extra.json`.

| Folder         | Role                                                                                                                                                                                                                                                                        | Status                                           |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `packages/ui`  | Tokens + 16 components (Button, Field, Tabs, Seg, Select, Chip, Switch, Card, Avatar, Pill, Badge, Kbd, Dialog, Popover, Menu, Sidebar) and catalogue page                                                                                                                  | Step 0 ✔                                         |
| `apps/desktop` | Electron: launcher and recording (screens 18, 2), local library (1), video page (3), home (7), history (12), archives and trash (15), local sharing, captions (4), editing (5), ⌘K search (10), settings (9), annotated screenshots (13), updates, installers, 40 languages | Steps 1–5 — to be validated on Windows and macOS |
| `web/landing`  | Download landing page (40 languages), legal notice, privacy policy                                                                                                                                                                                                          | Step 5 — legal texts to be completed             |

## Languages

The application and the landing page are available in 40 languages, including Arabic, Hebrew and Persian, written right to left. French is the source language; the application follows the computer's language, or the one chosen in Settings › General › Language.

The translations have not yet been reviewed by native speakers. If a translation seems clumsy or wrong, please suggest a fix (issue or pull request): see [`docs/TRANSLATION.md`](docs/TRANSLATION.md) for the application and [`web/landing/README.md`](web/landing/README.md) for the landing page.

## License

Sargo Clip is free software distributed under the [Apache 2.0 license](LICENSE). Developed by Sargo Digital. Third-party components (including FFmpeg, under GPL) are listed in [`docs/LICENCES-TIERS.md`](docs/LICENCES-TIERS.md).
