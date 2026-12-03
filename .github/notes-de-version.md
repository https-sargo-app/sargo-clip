<!-- Notes des versions publiées par .github/workflows/release.yml (modifiables avant publication). -->

Première version de Sargo Clip : enregistrez votre écran et votre caméra, retrouvez vos vidéos dans une bibliothèque locale. Gratuit, open source (Apache 2.0), tout reste sur votre ordinateur.

## Télécharger

- **Windows 10 et 11 (64 bits)** : `Sargo-Clip-Setup.exe`
- **macOS 12 ou plus récent, Mac Apple Silicon** : `Sargo-Clip.dmg`
- **Linux (64 bits)** : `Sargo-Clip.AppImage`

## Au premier lancement

Cette version n'est pas encore signée numériquement :

- **Windows** : si SmartScreen affiche « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires », puis « Exécuter quand même ».
- **macOS** : faites glisser Sargo Clip dans Applications, puis faites un clic droit sur l'application › « Ouvrir » › « Ouvrir ». Les mises à jour automatiques ne sont pas disponibles sur Mac tant que l'application n'est pas signée.
- **Linux** : rendez le fichier exécutable (`chmod +x Sargo-Clip.AppImage`), puis lancez-le.

## Dans cette version

- Enregistrement de l'écran, de la caméra et du micro, puis conversion en MP4.
- Bibliothèque locale, page vidéo, archives et corbeille.
- Partage sans serveur : copier, glisser, exporter en 720p, dossier synchronisé.
- Sous-titres, montage et recherche dans ce qui est dit, avec un modèle Whisper qui tourne sur l'ordinateur. Le modèle est téléchargé une fois, avec votre accord.
- Captures d'écran annotées.
- Réglages, et mises à jour depuis GitHub (désactivables).

## Licences

Sargo Clip est publié sous licence Apache 2.0. FFmpeg, inclus dans l'application, est sous licence GPL v3 : son code source est joint à cette version (fichiers `ffmpeg-<version>.tar.xz`, un par version de FFmpeg embarquée). Les autres licences se trouvent dans l'application, sous Réglages › À propos › Licences.
