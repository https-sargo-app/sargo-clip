# Licences des composants tiers

Sargo Clip est publié sous **Apache 2.0** (fichier `LICENSE`). L'application distribuée embarque des composants qui ont leurs propres licences ; il faut les respecter lors de la publication des installateurs.

| Composant | Rôle | Licence | Obligation principale |
|-----------|------|---------|-----------------------|
| Electron, Chromium | Application de bureau | MIT et licences Chromium | Électron fournit `LICENSES.chromium.html` dans l'installateur ; le conserver. |
| FFmpeg (paquet `ffmpeg-static`) | Conversion WebM → MP4, miniatures | **GPL v3** (compilation avec libx264) | Programme séparé, appelé en ligne de commande : la licence d'Apache n'est pas contaminée, mais il faut joindre la licence GPL de FFmpeg et indiquer où obtenir son code source (ou le fournir) avec chaque installateur. |
| transformers.js (`@huggingface/transformers`) | Transcription (étape 4) | Apache 2.0 | Mention de copyright et de la licence. |
| ONNX Runtime (`onnxruntime-node`) | Exécution du modèle Whisper | MIT | Mention de copyright ; ses propres composants tiers sont listés dans `ThirdPartyNotices.txt` du paquet, à joindre. |
| sharp / libvips (dépendance de transformers.js) | Non utilisé par Sargo Clip (images) | Apache 2.0 / LGPL v3 (libvips) | Bibliothèque chargée dynamiquement : joindre la licence LGPL. À retirer de l'installateur si possible (étape 5). |
| Modèle Whisper small (OpenAI, export ONNX `onnx-community/whisper-small_timestamped`) | Poids du modèle, **téléchargés par l'utilisateur**, non inclus dans l'installateur | MIT | Mention dans l'écran « À propos » et le dialogue de téléchargement. |
| React, React Router, Zustand | Interface | MIT | Mention de copyright. |
| Inter (`@fontsource/inter`) | Police | SIL Open Font License 1.1 | Mention de la licence. |

À faire avant la première publication (étape 5) :
- générer automatiquement la liste des licences des dépendances npm (ex. `license-checker`) et l'inclure dans l'installateur ;
- ajouter la licence et l'offre de code source de FFmpeg dans un écran « À propos » ou un fichier de l'installateur ;
- envisager une compilation de FFmpeg en LGPL (sans libx264, avec l'encodeur H.264 du système : VideoToolbox sur macOS, Media Foundation sur Windows) si l'on veut éviter la GPL.
