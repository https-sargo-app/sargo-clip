<!-- Notes des versions publiées par .github/workflows/release.yml (modifiables avant publication). -->

Sargo Clip : enregistrez votre écran et votre caméra, retrouvez vos vidéos dans une bibliothèque locale. Gratuit, open source (Apache 2.0), tout reste sur votre ordinateur.

## Nouveautés de la version 1.1.0

Un enregistreur entièrement repensé :

- **Barre d'enregistrement flottante** : choisissez Écran, Fenêtre, Zone ou Caméra seule, activez la caméra et le micro d'un clic, puis « Enregistrer ». Raccourcis : ⌥⇧1 à 4 sur Mac, Ctrl+Maj+1 à 4 sur Windows.
- **Bulle caméra réglable**, incrustée dans la vidéo :
  - taille au curseur ;
  - formes ronde, carrée, paysage ou portrait ;
  - filtres de couleur ;
  - fond flou, de couleur ou en image derrière vous ;
  - effet miroir ;
  - « Masquer la caméra ».
- **Notes de l'orateur** : une fenêtre qui n'apparaît pas dans la vidéo, avec défilement automatique.
- **Fond** derrière une fenêtre ou une zone : dégradés, couleurs ou image, avec marge et coins arrondis, dans une vidéo au format 16:9.
- **Son de l'ordinateur** enregistré avec le micro (Windows ; macOS 13 et plus).
- **Clics surlignés** dans la vidéo. Sur Mac, macOS demande l'autorisation « Surveillance de l'entrée ».
- **Icônes du bureau masquées** pendant l'enregistrement (Windows, macOS).

Tout fonctionne hors connexion : le détourage de la bulle tourne sur l'ordinateur.

## Télécharger

- **Windows 10 et 11 (64 bits)** : `Sargo-Clip-Setup.exe`
- **macOS 12 ou plus récent, Mac Apple Silicon** : `Sargo-Clip.dmg`
- **Linux (64 bits)** : `Sargo-Clip.AppImage`

## Au premier lancement

Cette version n'est pas encore signée numériquement :

- **Windows** : si SmartScreen affiche « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires », puis « Exécuter quand même ».
- **macOS** : faites glisser Sargo Clip dans Applications, puis ouvrez-le. Au premier lancement, macOS indique qu'il ne peut pas vérifier l'application : cliquez sur « Terminé » (ou « OK »), ouvrez Réglages Système › Confidentialité et sécurité, descendez jusqu'au message sur Sargo Clip et cliquez sur « Ouvrir quand même », puis confirmez. Sur macOS 12 à 14, un clic droit sur l'application › « Ouvrir » › « Ouvrir » suffit. Les mises à jour automatiques ne sont pas disponibles sur Mac tant que l'application n'est pas signée.
  - Si macOS affiche malgré tout « Sargo Clip est endommagé », ne le mettez pas à la Corbeille : ouvrez le Terminal et lancez `xattr -cr "/Applications/Sargo Clip.app"`, puis rouvrez l'application.
- **Linux** : rendez le fichier exécutable (`chmod +x Sargo-Clip.AppImage`), puis lancez-le.

## Dans cette version

- Enregistrement de l'écran, d'une fenêtre ou d'une zone, de la caméra, du micro et du son de l'ordinateur, puis conversion en MP4.
- Bibliothèque locale, page vidéo, archives et corbeille.
- Partage sans serveur : copier, glisser, exporter en 720p, dossier synchronisé.
- Sous-titres, montage et recherche dans ce qui est dit, avec un modèle Whisper qui tourne sur l'ordinateur. Le modèle est téléchargé une fois, avec votre accord.
- Captures d'écran annotées.
- Réglages, et mises à jour depuis GitHub (désactivables).

## Licences

Sargo Clip est publié sous licence Apache 2.0. FFmpeg, inclus dans l'application, est sous licence GPL v3 : son code source est joint à cette version (fichiers `ffmpeg-<version>.tar.xz`, un par version de FFmpeg embarquée). Les autres licences se trouvent dans l'application, sous Réglages › À propos › Licences.
