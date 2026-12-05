# Licences des composants tiers

Sargo Clip est publié sous **Apache 2.0** (fichier `LICENSE`). L'application distribuée embarque des composants qui ont leurs propres licences ; il faut les respecter lors de la publication des installateurs.

| Composant | Rôle | Licence | Obligation principale |
|-----------|------|---------|-----------------------|
| Electron, Chromium | Application de bureau | MIT et licences Chromium | Électron fournit `LICENSES.chromium.html` dans l'installateur ; le conserver. |
| FFmpeg (paquet `ffmpeg-static`) | Conversion WebM → MP4, miniatures | **GPL v3** (compilation avec libx264) | Programme séparé, appelé en ligne de commande : la licence d'Apache n'est pas contaminée, mais il faut joindre la licence GPL de FFmpeg et indiquer où obtenir son code source (ou le fournir) avec chaque installateur. |
| transformers.js (`@huggingface/transformers`) | Transcription (étape 4) | Apache 2.0 | Mention de copyright et de la licence. |
| ONNX Runtime (`onnxruntime-node`) | Exécution du modèle Whisper | MIT | Mention de copyright ; ses propres composants tiers sont listés dans `ThirdPartyNotices.txt` du paquet, à joindre. |
| sharp / libvips (dépendance de transformers.js) | Non utilisé par Sargo Clip (images) | Apache 2.0 / LGPL v3 (libvips) | Bibliothèque chargée dynamiquement, hors de l'archive asar ; licence jointe dans `LICENCES-NPM.txt`. Ne peut pas être retirée : transformers.js la charge au démarrage. |
| Modèle Whisper small (OpenAI, export ONNX `onnx-community/whisper-small_timestamped`) | Poids du modèle, **téléchargés par l'utilisateur**, non inclus dans l'installateur | MIT | Mention dans l'écran « À propos » et le dialogue de téléchargement. |
| MediaPipe Tasks Vision (`@mediapipe/tasks-vision`, module WebAssembly) et modèle « Selfie Segmenter » | Détourage de la personne dans la bulle caméra (fonds flous, de couleur ou en image) | Apache 2.0 | Mention de copyright et de la licence (`MEDIAPIPE.txt`). Le moteur et le modèle (`src/renderer/src/assets/selfie_segmenter.tflite`) sont livrés avec l'application : rien n'est téléchargé. |
| uiohook-napi et libuiohook | Clics surlignés : repérage des clics de souris pendant l'enregistrement | MIT (uiohook-napi) et **LGPL v3** (libuiohook, compilée dans le module natif) | Module natif chargé dynamiquement, hors de l'archive asar, donc remplaçable ; mention et emplacement du code source dans `UIOHOOK.txt`. |
| React, React Router, Zustand | Interface | MIT | Mention de copyright. |
| Inter (`@fontsource/inter`) | Police de l'interface ; trois graisses (`resources/polices`, fichiers woff) utilisées par FFmpeg pour les sous-titres incrustés | SIL Open Font License 1.1 | Mention de la licence ; `OFL.txt` est livré avec les polices, dans le dossier `polices` de l'installateur. |
| electron-updater (et builder-util-runtime) | Mises à jour depuis les GitHub Releases | MIT | Mention de copyright. |
| Space Grotesk, JetBrains Mono (`@fontsource/…`) | Polices de la landing page (pas de l'application) | SIL Open Font License 1.1 | Mention de la licence ; fichiers servis par la landing, sans appel à Google Fonts. |
| Photos de visages (Unsplash, 8 photographes) | Bulles caméra de la landing page (pas de l'application) | Licence Unsplash | Aucune mention obligatoire ; crédits tenus dans `web/landing/src/assets/visages/CREDITS.md`. Interdit de revendre les photos telles quelles. |
| Fluent Emoji 3D (Microsoft, via `@lobehub/fluent-emoji-3d`) | Réactions du bandeau rouge de la landing page | MIT | Mention de copyright et de la licence : `web/landing/src/assets/emojis/CREDITS.md`. Images copiées dans le dépôt, pas de dépendance npm. |

Joint à chaque installateur (dossier `licences`, ouvert par Réglages › À propos › « Licences ») par `apps/desktop/scripts/licences.mjs` :
- `LICENSE.txt` et `NOTICE.txt` de Sargo Clip, et ce fichier ;
- `LICENCES-NPM.txt` : texte de licence de chaque module npm inclus (liste produite par `pnpm licenses list --prod`) ;
- `FFMPEG-LICENSE.txt` (GPL v3), `FFMPEG-README.txt` et `FFMPEG-SOURCE.txt` : version exacte du binaire embarqué (lue sur le binaire, elle peut varier selon le système : 7.0.2 sous Linux avec ffmpeg-static 5.3.0) et emplacement du code source. Le workflow de publication dépose `ffmpeg-<version>.tar.xz` à côté des installateurs, dans la même version GitHub ;
- `ONNXRUNTIME-ThirdPartyNotices.txt` (renvoi vers l'avis publié par le projet, le paquet npm ne le contient pas) ;
- `MEDIAPIPE.txt` : MediaPipe Tasks Vision et le modèle de détourage (Apache 2.0), intégrés au code de l'interface ;
- `UIOHOOK.txt` : uiohook-napi (MIT) et libuiohook (LGPL v3), module natif des clics surlignés.

Electron joint `LICENSE.electron.txt` et `LICENSES.chromium.html` à côté de l'exécutable.

Reste possible : une compilation de FFmpeg en LGPL (sans libx264, avec l'encodeur H.264 du système : VideoToolbox sur macOS, Media Foundation sur Windows) pour sortir de la GPL. sharp (libvips, LGPL) reste inclus : transformers.js le charge au démarrage. libuiohook (LGPL) est dans le même cas : module natif séparé, remplaçable.
