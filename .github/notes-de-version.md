<!-- Notes des versions publiées par .github/workflows/release.yml (modifiables avant publication). -->

Sargo Clip : enregistrez votre écran et votre caméra, retrouvez vos vidéos dans une bibliothèque locale. Gratuit, open source (Apache 2.0), tout reste sur votre ordinateur.

## Nouveautés de la version 1.2.4

- **Un « × » pour fermer** : les petits panneaux que vous ouvrez pour modifier quelque chose (réglages de la caméra, panneau de la barre, réglages d’un zoom, recherche, chapitres, nouveau tag, fenêtres de dialogue) se ferment d’un clic sur la croix.
- **Corrections** :
  - sans compte à rebours, sur un ordinateur très sollicité, une prise courte avec la caméra pouvait donner une vidéo vide : l’enregistrement attend désormais la première image ;
  - le vu-mètre du micro ne manque plus les sons brefs ;
  - deux tags ajoutés coup sur coup ne s’effacent plus l’un l’autre ;
  - Sargo Clip pouvait refuser de se fermer si l’on quittait juste à l’ouverture de la barre.

## Également nouveau depuis la version 1.2.2

- **Choix de la fenêtre corrigé** : pendant le choix, votre écran et vos fenêtres restent visibles (une page blanche les cachait). La fenêtre survolée est assombrie et entourée, avec « Choisir » suivi de son nom.
- **Fenêtre choisie repérée** : un contour et son nom restent autour de la fenêtre choisie jusqu’à l’enregistrement, et la suivent si vous la déplacez. Ils n’apparaissent pas dans la vidéo.
- **Caméra seule** : plus de marge blanche autour de l’aperçu.
- **Bulle caméra simplifiée** : le bouton marche/arrêt est retiré ; coupez la caméra depuis le bouton « Caméra » de la barre.
- **Images de fond d’origine** : Trame, Ciel, Acier, Pêche et Nuit sont les images d’origine, pixel pour pixel, à leurs dimensions d’origine.

## Rappel : nouveautés de la version 1.2.2

- **Fond d’écran qui masque le bureau (Mac)** : le fond se place désormais au-dessus des icônes du bureau et sous vos fenêtres. Seules les fenêtres restent visibles.
- **Choix de la fenêtre** : en mode Fenêtre, survolez une fenêtre ouverte : elle est entourée, avec une étiquette « Choisir » suivie de son nom. Si la liste des fenêtres ne peut pas être lue, les vignettes des fenêtres s’ouvrent à la place.
- **Caméra seule** : un grand aperçu de la caméra s’affiche au centre de l’écran avant l’enregistrement, avec un bouton « Plein écran » (Échap pour en sortir).

## Rappel : nouveautés de la version 1.2.1

- **Cinq images de fond** : Trame, Ciel, Acier, Pêche et Nuit, au format horizontal. Choisissez-les dans « Fond », derrière une fenêtre ou une zone, ou dans « Fond d’écran », affiché sous vos fenêtres tant que Sargo Clip est ouvert. Elles sont incluses dans l'application et fonctionnent hors connexion.

## Rappel : nouveautés de la version 1.2.0

Plus de confort pour enregistrer, et de nouveaux formats pour partager :

- **Barre en icônes et caméra en direct** : la bulle s'affiche dès l'ouverture, avec un panneau pour sa taille et sa forme ; en mode Fenêtre, survolez la fenêtre à enregistrer pour la choisir.
- **Pendant l'enregistrement** :
  - dessinez à l'écran (stylo, flèche, gomme) ;
  - floutez des zones ;
  - rognez les dernières secondes sans tout recommencer.
- **Repères** : un clic sur le drapeau, ou ⌥⇧M (Mac) / Ctrl+Maj+M (Windows), marque un moment. Chaque repère devient un chapitre de la vidéo.
- **Micro surveillé** : vu-mètre dans la barre et alerte « Micro muet ? » si aucun son n'arrive.
- **Zoom sur les clics** (à activer dans les Réglages) : des zooms sont proposés au montage, à l'endroit où vous avez cliqué, et restent modifiables.
- **Chapitres et tags** : découpez la vidéo en parties et copiez les chapitres pour une description. Classez vos vidéos par tags et retrouvez-les depuis la bibliothèque ou la recherche ⌘K.
- **Nouveaux formats de partage** :
  - vidéo verticale 9:16 ou carrée, recadrée ou entière sur un fond flou ;
  - sous-titres incrustés ;
  - GIF de 10 s ;
  - son seul (M4A).
- **Son plus propre** : réduction du bruit renforcée après l'enregistrement, et volume harmonisé des fichiers partagés.

Tout fonctionne toujours hors connexion.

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
- Partage sans serveur : copier, glisser, exporter (originale, 720p, 9:16, carrée, GIF, audio), dossier synchronisé.
- Sous-titres, montage, chapitres, tags et recherche dans ce qui est dit, avec un modèle Whisper qui tourne sur l'ordinateur. Le modèle est téléchargé une fois, avec votre accord.
- Captures d'écran annotées.
- Réglages, et mises à jour depuis GitHub (désactivables).

## Licences

Sargo Clip est publié sous licence Apache 2.0. FFmpeg, inclus dans l'application, est sous licence GPL v3 : son code source est joint à cette version (fichiers `ffmpeg-<version>.tar.xz`, un par version de FFmpeg embarquée). Les autres licences se trouvent dans l'application, sous Réglages › À propos › Licences.
