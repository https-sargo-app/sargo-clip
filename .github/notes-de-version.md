<!-- Notes des versions publiées par .github/workflows/release.yml (modifiables avant publication). -->

<!-- Les notes sont en français, puis en anglais : garder les deux parties à jour. -->

**English version below:** [English](#english)

Sargo Clip : enregistrez votre écran et votre caméra, retrouvez vos vidéos dans une bibliothèque locale. Gratuit, open source (Apache 2.0), tout reste sur votre ordinateur.

## Nouveautés de la version 1.2.4

- **40 langues** : Sargo Clip suit la langue de votre ordinateur, ou celle choisie dans Réglages › Général › Langue (le changement s’applique au redémarrage). L’arabe, l’hébreu et le persan s’affichent de droite à gauche. Les traductions n’ont pas encore été relues par des locuteurs natifs : les suggestions sont les bienvenues (ticket ou pull request).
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
- Interface en 40 langues.

## Licences

Sargo Clip est publié sous licence Apache 2.0. FFmpeg, inclus dans l'application, est sous licence GPL v3 : son code source est joint à cette version (fichiers `ffmpeg-<version>.tar.xz`, un par version de FFmpeg embarquée). Les autres licences se trouvent dans l'application, sous Réglages › À propos › Licences.

---

## English

Sargo Clip: record your screen and your camera, and find your videos in a local library. Free, open source (Apache 2.0), everything stays on your computer.

### What's new in version 1.2.4

- **40 languages**: Sargo Clip follows your computer's language, or the one chosen in Settings › General › Language (the change applies after a restart). Arabic, Hebrew and Persian are displayed right to left. The translations have not yet been reviewed by native speakers: suggestions are welcome (issue or pull request).
- **A "×" to close**: the small panels you open to change something (camera settings, bar panel, zoom settings, search, chapters, new tag, dialog windows) close with a click on the cross.
- **Fixes**:
  - without a countdown, on a very busy computer, a short take with the camera could produce an empty video: recording now waits for the first frame;
  - the microphone level meter no longer misses short sounds;
  - two tags added one right after the other no longer erase each other;
  - Sargo Clip could refuse to close if you quit just as the bar was opening.

### Also new since version 1.2.2

- **Window selection fixed**: while choosing, your screen and your windows stay visible (a blank page used to hide them). The hovered window is darkened and outlined, with "Choose" followed by its name.
- **Chosen window outlined**: an outline and its name stay around the chosen window until recording starts, and follow it if you move it. They do not appear in the video.
- **Camera only**: no more white margin around the preview.
- **Simpler camera bubble**: the on/off button is removed; turn the camera off with the "Camera" button in the bar.
- **Original background images**: Weave, Sky, Steel, Peach and Night are the original images, pixel for pixel, at their original size.

### Reminder: what's new in version 1.2.2

- **Wallpaper that hides the desktop (Mac)**: the background now sits above the desktop icons and below your windows. Only the windows remain visible.
- **Window selection**: in Window mode, hover over an open window: it is outlined, with a "Choose" label followed by its name. If the list of windows cannot be read, the window thumbnails open instead.
- **Camera only**: a large camera preview appears in the middle of the screen before recording, with a "Full screen" button (Esc to exit).

### Reminder: what's new in version 1.2.1

- **Five background images**: Weave, Sky, Steel, Peach and Night, in landscape format. Choose them in "Background", behind a window or an area, or in "Wallpaper", shown below your windows while Sargo Clip is open. They are included in the application and work offline.

### Reminder: what's new in version 1.2.0

More comfort when recording, and new formats for sharing:

- **Icon bar and live camera**: the bubble appears as soon as the bar opens, with a panel for its size and shape; in Window mode, hover over the window to record to choose it.
- **While recording**:
  - draw on the screen (pen, arrow, eraser);
  - blur areas;
  - trim the last few seconds without starting over.
- **Markers**: a click on the flag, or ⌥⇧M (Mac) / Ctrl+Shift+M (Windows), marks a moment. Each marker becomes a chapter of the video.
- **Microphone monitoring**: level meter in the bar and a "Mic muted?" alert if no sound comes in.
- **Zoom on clicks** (to turn on in Settings): zooms are suggested in the editor, where you clicked, and can still be changed.
- **Chapters and tags**: split the video into parts and copy the chapters into a description. Sort your videos with tags and find them from the library or the ⌘K search.
- **New sharing formats**:
  - vertical 9:16 or square video, cropped or whole on a blurred background;
  - burned-in captions;
  - 10 s GIF;
  - audio only (M4A).
- **Cleaner sound**: stronger noise reduction after recording, and normalized volume of shared files.

Everything still works offline.

### Download

- **Windows 10 and 11 (64-bit)**: `Sargo-Clip-Setup.exe`
- **macOS 12 or later, Apple Silicon Mac**: `Sargo-Clip.dmg`
- **Linux (64-bit)**: `Sargo-Clip.AppImage`

### First launch

This version is not digitally signed yet:

- **Windows**: if SmartScreen shows "Windows protected your PC", click "More info", then "Run anyway".
- **macOS**: drag Sargo Clip into Applications, then open it. On first launch, macOS says it cannot verify the application: click "Done" (or "OK"), open System Settings › Privacy & Security, scroll down to the message about Sargo Clip and click "Open Anyway", then confirm. On macOS 12 to 14, right-clicking the application › "Open" › "Open" is enough. Automatic updates are not available on Mac until the application is signed.
  - If macOS still says "Sargo Clip is damaged", do not move it to the Trash: open Terminal and run `xattr -cr "/Applications/Sargo Clip.app"`, then reopen the application.
- **Linux**: make the file executable (`chmod +x Sargo-Clip.AppImage`), then run it.

### In this version

- Recording of the screen, a window or an area, the camera, the microphone and the computer sound, then conversion to MP4.
- Local library, video page, archives and trash.
- Sharing without a server: copy, drag, export (original, 720p, 9:16, square, GIF, audio), synced folder.
- Captions, editing, chapters, tags and search in what is said, with a Whisper model that runs on the computer. The model is downloaded once, with your consent.
- Annotated screenshots.
- Settings, and updates from GitHub (can be turned off).
- Interface in 40 languages.

### Licenses

Sargo Clip is released under the Apache 2.0 license. FFmpeg, included in the application, is under the GPL v3 license: its source code is attached to this release (`ffmpeg-<version>.tar.xz` files, one per bundled FFmpeg version). The other licenses can be found in the application, under Settings › About › Licenses.
