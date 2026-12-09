# Décisions

## 2 décembre 2026 — Application 100 % locale, open source

**Décidé par Sargo Digital :**
- Sargo Clip est une **application de bureau open source** que l'on télécharge. Elle ne dépend d'**aucun serveur** : ni hébergé par Sargo Digital, ni à installer par les utilisateurs.
- **Licence : Apache 2.0.**
- Pas de comptes : la connexion e-mail + mot de passe, choisie avant cette décision, est abandonnée.

**Conséquences dans le code (étape 2) :**
- Supprimés : `server/` (API, base PostgreSQL, stockage S3), `packages/api`, `deploy/`, `apps/web-viewer`, l'écran de connexion (14), les espaces d'équipe (écrans 11 et 17), l'envoi des vidéos.
- La bibliothèque est locale : vidéos MP4 dans `Vidéos/Sargo Clip`, index dans le profil de l'application (`bibliotheque.json`), miniatures générées par ffmpeg. Lecture par un protocole interne (`sargo-media://`) limité aux vidéos de la bibliothèque.
- Conservés en local : bibliothèque (1), page vidéo (3), accueil (7), historique et « À regarder plus tard » (12), archives et corbeille (15, effacement après 30 jours), import de fichiers vidéo.

**Questions ouvertes concernées :**
- Q2 (hébergement) : sans objet.
- Q3 (comptes) : sans objet.
- Q1 (transcription et IA) : reste ouverte ; une application 100 % locale implique un modèle exécuté sur l'ordinateur (ex. Whisper) ou une clé d'API fournie par l'utilisateur.
- Q10 (modèle économique) : l'application est gratuite et open source.

**Plan à redéfinir (`docs/PLAN.md`) :**
- Étape 3 (partage, page client, commentaires, réactions, vues, notifications, profil) : ces fonctions supposent un serveur. Sans serveur, le partage se limite au fichier vidéo (copier, exporter, envoyer). À redéfinir avec Sargo Digital.
- Étape 4 (IA) : dépend de Q1.
- Étape 5 : captures annotées, réglages (sans rôles ni membres), installateurs signés, mises à jour automatiques, landing page.

## 2 décembre 2026 — Étape 3 : partage local

**Décidé par Sargo Digital :** le partage se fait sans serveur, en transmettant le fichier ; la version allégée est en **720p**.

**Réalisé :**
- Dialogue « Partager la vidéo » (page vidéo, menu « … » des cartes, « Vidéo prête ») :
  - qualité **Originale** ou **Optimisée · 720p** (H.264 CRF 28, son AAC 96 kb/s, jamais agrandie), préparée une fois puis gardée en cache ;
  - alerte au-delà de 25 Mo (limite courante des pièces jointes) ;
  - **Copier la vidéo** (presse-papiers au format du système) ;
  - **glisser la miniature** vers un e-mail ou une conversation ;
  - **Partager…** : feuille de partage de macOS (AirDrop, Mail, Messages) ; ailleurs, affichage du fichier dans l'explorateur ;
  - **Exporter…** vers l'emplacement choisi ;
  - **Dossier de partage** : un dossier synchronisé (OneDrive, Google Drive, Dropbox, iCloud) choisi une fois ; l'utilisateur récupère ensuite le lien depuis son service.
- Les fichiers partagés portent le titre de la vidéo (« Démonstration du produit (720p).mp4 »).

**Non retenu pour l'instant :** intégration directe avec Google Drive ou OneDrive (lien automatique) ; page de partage HTML autonome (à envisager avec l'étape 4, sous-titres et chapitres).

## 2 décembre 2026 — Étape 4 : sous-titres, montage et recherche, avec un modèle local

**Décidé par Sargo Digital :**
- Transcription par **Whisper exécuté sur l'ordinateur** (question ouverte n° 1 tranchée). Le modèle est **téléchargé une seule fois**, avec l'accord de l'utilisateur, puis tout fonctionne hors connexion. Les vidéos ne sont jamais envoyées en ligne.
- **Résumé, chapitres et assistant IA : reportés** (ils demanderaient un grand modèle de langue local ou une clé d'API).

**Réalisé :**
- Modèle : `whisper-small` d'OpenAI (licence MIT), export ONNX quantifié avec horodatage des mots (`onnx-community/whisper-small_timestamped`, révision figée), ≈ 250 Mo. Téléchargement reprenable, empreintes SHA-256 vérifiées, rangé dans le profil (`modeles/`). Seul appel réseau de l'application, et uniquement sur action de l'utilisateur (« Activer la transcription »).
- Moteur : transformers.js + ONNX Runtime dans un processus séparé (`utilityProcess`), arrêté après une minute d'inactivité. Langue détectée automatiquement ou choisie. Ordre de grandeur sur un processeur à 4 cœurs : une vidéo de 6 min 30 transcrite en 5 à 6 minutes.
- Transcription lancée automatiquement après chaque enregistrement une fois le modèle installé, ou à la demande (« Générer les sous-titres »).
- **Sous-titres (écran 4)** : correction ligne par ligne, scinder, supprimer, ajouter, rechercher et remplacer, six styles, position, taille, caractères par ligne, enregistrement automatique, export **.srt** (UTF-8). Bouton CC dans le lecteur.
- **Mots parasites et silences** (page vidéo et écran 5) : « euh », « hum », « bah »… et pauses de plus d'une seconde coupés de la vidéo.
- **Montage (écran 5)** : « Couper et assembler » (scinder, supprimer, rogner aux poignées, ajouter un clip de la bibliothèque, annuler / rétablir) et « Par la transcription » (supprimer un mot coupe la vidéo). Aperçu sans rendu, puis rendu ffmpeg à l'enregistrement. **La vidéo d'origine est gardée** : « Revenir à l'original » reste possible après coup. Les sous-titres suivent le montage.
- **Recherche globale (écran 10, ⌘K / Ctrl+K)** : titres, dossiers et texte prononcé, extrait surligné et horodaté, ⌘↵ ouvre la vidéo au moment trouvé.

**Adapté ou non retenu (application locale) :**
- Écran 4 : onglet « Langues » (traduction) et option « Incruster » (sous-titres gravés dans l'image) non réalisés.
- Écran 10 : filtre « Personnes » et portée « Dans : espace » retirés (pas de comptes ni d'espaces) ; le champ « Coller un lien Sargo Clip » du dialogue « Ajouter un clip » devient une recherche dans la bibliothèque.
- Le champ de recherche de l'en-tête ouvre désormais la recherche ⌘K.


## 3 décembre 2026 — Étape 5 : captures, réglages, distribution

**Décidé par Sargo Digital :**
- **Hébergement des installateurs** (question n° 5) : GitHub Releases du dépôt. La landing page pointe vers `releases/latest/download/Sargo-Clip-Setup.exe` et `Sargo-Clip.dmg`.
- **Mises à jour** : vérifiées au démarrage dans les GitHub Releases (`electron-updater`), désactivables dans Réglages › Général. Rien n'est téléchargé sans que l'utilisateur clique sur « Redémarrer ».
- **Formulaire avant téléchargement** (question n° 6, en partie) : gardé. L'outil qui reçoit les contacts n'est pas choisi : l'adresse d'envoi se règle au moment du build (`VITE_LEAD_ENDPOINT`) ; vide, rien n'est envoyé ni enregistré et le téléchargement démarre quand même.
- **Comparatif** (question n° 8) : neutralisé. Aucun concurrent nommé, aucun logo tiers.

**Réalisé :**
- **Captures d'écran annotées (écran 13)** : raccourci ⌥⇧S / Ctrl+Maj+S, entrée « Capture d'écran » de la barre des menus et bouton du lanceur. Choix d'une zone ou de tout l'écran, puis éditeur : flèche, cadre, texte, numéro, flou, surligneur, quatre couleurs, déplacement, annuler / rétablir. L'image d'origine (`Images/Sargo Clip`) n'est jamais modifiée : les annotations sont gardées à part et appliquées à l'export (« Copier l'image », « Télécharger .png »). Onglet « Captures d'écran » dans la bibliothèque.
- **Réglages (écran 9)** : Général (dossier de partage synchronisé, mises à jour), Enregistrement (qualité maximale, compte à rebours, caméra en miroir, raccourcis), Sous-titres (transcription automatique, langue, modèle installé ou à supprimer), Données (emplacement et taille de la bibliothèque, suppression automatique des archives après 6, 12 ou 24 mois), À propos (version, licences, code source).
- **Installateurs** : `.exe` (NSIS, Windows x64), `.dmg` (macOS, Apple Silicon), `.AppImage` (Linux x64), construits et déposés en brouillon de version par `.github/workflows/release.yml` à chaque étiquette `v*`. Les licences (Apache 2.0, composants tiers, GPL de FFmpeg et offre de code source) sont jointes dans le dossier `licences` ; le code source de FFmpeg est déposé à côté des installateurs.
- **Landing page** (`web/landing`) : page de téléchargement, mentions légales et politique de confidentialité, polices locales, aucun service tiers.

**Adapté ou non retenu (application locale) :**
- Écran 13 : « Copier le lien » remplacé par « Copier l'image », « Télécharger .png » et « Afficher dans le dossier » (pas de serveur pour héberger un lien).
- Écran 9 : onglets Compte, Équipe, Facturation, Intégrations et Notifications retirés (pas de comptes ni de serveur) ; « rôles » de l'étape 5 sans objet.
- macOS : seulement Apple Silicon (le binaire FFmpeg embarqué est celui du processeur de la machine de compilation). Une version Intel demanderait une seconde compilation.

## 3 décembre 2026 — Landing page en ligne

**Décidé par Sargo Digital :**
- **Hébergement** : GitHub Pages, à l'adresse `https://https-sargo-app.github.io/sargo-clip/`, mise en ligne par `.github/workflows/landing.yml` à chaque modification de `web/landing` fusionnée sur `main`.
- **Publiée sans les pages légales** tant que leurs textes ne sont pas fournis (question n° 7). Les pages « Mentions légales » et « Politique de confidentialité » restent dans le code ; elles ne sont pas construites et aucun lien n'y mène (`VITE_PAGES_LEGALES=0`). Pour les publier : compléter les textes, puis définir la variable du dépôt `LANDING_PAGES_LEGALES` à `1`.

**À noter :** un site édité en France doit afficher des mentions légales (éditeur, hébergeur, contact) ; leur absence est un risque assumé en attendant les textes. Le formulaire reste en place, mais sans outil d'envoi (question n° 6) les coordonnées saisies ne sont ni envoyées ni enregistrées.

## 3 décembre 2026 — Téléchargement direct sur la landing page

**Décidé par Sargo Digital :** tant qu'aucun outil ne reçoit les contacts (question n° 6), la landing propose un **téléchargement direct**, sans formulaire ni coordonnées demandées (« Gratuit. Sans inscription. »).

**Réalisé :** le mode dépend de l'adresse d'envoi, lue au build (`VITE_LEAD_ENDPOINT`, variable du dépôt `LEAD_ENDPOINT` pour la version en ligne) :
- vide : téléchargement direct ; le formulaire, l'écran « Téléchargement prêt » et la question de la FAQ sur les coordonnées ne sont pas dans la page ;
- renseignée : le formulaire avant téléchargement revient tel quel, sans changement de code.

Les deux variantes sont testées (`e2e/landing.spec.ts` et `e2e/landing-formulaire.spec.ts`).

## 3 décembre 2026 — Version 1.0.1 : ouverture sur Mac

**Constaté :** sur un Mac Apple Silicon, la 1.0.0 téléchargée s'affichait comme « endommagée ». Sans certificat, electron-builder ne signait pas du tout l'application ; or macOS refuse comme « endommagée » une application téléchargée dont la signature manque ou ne correspond plus au contenu.

**Décidé par Sargo Digital :** corriger et publier une 1.0.1.

**Réalisé :** en l'absence de certificat, le workflow de publication signe l'application macOS **ad hoc** (`mac.identity: "-"`, sans « hardened runtime », réservé à la notarisation), puis vérifie la signature de l'application et de la copie contenue dans le `.dmg` (`codesign --verify --deep --strict`). Le visiteur voit l'avertissement habituel des applications non notarisées, contournable dans Réglages Système › Confidentialité et sécurité › « Ouvrir quand même ». Seuls un certificat « Developer ID » et la notarisation (question n° 4) suppriment tout avertissement et permettent les mises à jour automatiques sur Mac.

## 3 décembre 2026 — Mention « Créé par Sargo Digital »

**Décidé par Sargo Digital :** la mention « Créé par Sargo Digital », suivie de « Téléchargez le vôtre » et du lien vers la landing page, figure partout où l'application ou ses fichiers sont vus. Elle est **toujours présente** : aucun réglage ne la retire. (Le mot « gratuitement » a été retiré des textes visibles le 9 déc. 2026, sans équivalent.)

**Réalisé** (textes et adresse dans `apps/desktop/src/shared/brand.ts`) :
- **Application** : bas de la barre latérale et onglet « À propos » des Réglages ; le lien s'ouvre dans le navigateur.
- **Vidéos partagées** (« Partager », deux qualités) : filigrane en bas à droite pendant toute la vidéo, puis carton de fin de 3 s (fond encre, mention, invitation, adresse). ffmpeg incruste deux images, `resources/marque/filigrane.png` et `carton.png`, produites par `node apps/desktop/scripts/marque.mjs` et versionnées. Les deux qualités sont donc toujours réencodées ; le cache est invalidé par `BRAND_REVISION` (`main/share.ts`) si la mention change. Les vidéos de la bibliothèque ne sont pas modifiées.
- **Captures copiées ou téléchargées** : bandeau encre sous l'image (une ou deux lignes selon la largeur). L'aperçu dans l'éditeur reste sans bandeau.

## 3 décembre 2026 — Composition de l'image enregistrée (lot 1 de l'enregistreur)

**Contexte :** l'enregistreur doit reprendre les fonctions de l'enregistreur de référence fourni par Sargo Digital (modes, bulle caméra réglable, fonds, notes, clics, son de l'ordinateur), en cinq lots. Ce premier lot pose le socle.

**Réalisé :**
- En mode écran + caméra, l'image enregistrée est **composée** dans la fenêtre cachée de capture : l'écran, puis la bulle caméra (rond, anneau blanc, ombre, miroir). Le dessin se fait dans un worker (`capture/compositor.worker.ts`) à 30 images/s, à partir des pistes lues image par image (`MediaStreamTrackProcessor`). L'image composée forme une piste (`MediaStreamTrackGenerator`) enregistrée comme avant (WebM, puis MP4).
- La fenêtre de la bulle n'est plus filmée (`setContentProtection`). Le processus principal transmet sa position au compositeur à chaque déplacement ou changement de taille, en fractions de l'écran filmé. Ses boutons (S, M, L) n'apparaissent plus dans la vidéo.
- Une fenêtre enregistrée a aussi sa bulle caméra, à la même place relative que sur l'écran.
- Caméra indisponible : l'écran est enregistré sans bulle.
- Les modes écran seul et caméra seule restent un flux brut, sans composition.

**À noter :** la protection contre la capture demande macOS ou Windows 10 2004 et plus. Si un système filmait quand même la fenêtre de la bulle, celle-ci serait recouverte par la bulle composée, dessinée exactement au même endroit. Sous Linux, la protection n'existe pas (le test E2E vide la fenêtre de la bulle pour vérifier la composition seule).

## 4 décembre 2026 — Barre de lancement et modes d'enregistrement (lot 2 de l'enregistreur)

**Réalisé :**
- Le lanceur (écran 18) devient une **barre flottante** centrée en bas de l'écran actif, déplaçable par sa poignée et jamais filmée. Elle remplace la mise en page de sa maquette ; ses textes restent en français. Elle contient : Fermer, les modes, la source choisie, Caméra et Micro (activer, puis choisir l'appareil), « Plus d'options » et Enregistrer. Les menus s'ouvrent au-dessus de la barre.
- **Quatre modes** : Écran, Fenêtre, Zone, Caméra seule. La caméra s'active ou se coupe indépendamment du mode (elle forme la bulle). Les anciens réglages sont convertis : écran + caméra → Écran avec caméra ; écran seul → Écran sans caméra.
- **Fenêtre** et **Écran** (s'il y en a plusieurs) se choisissent sur des vignettes.
- **Zone** : on la trace en glissant sur l'écran. Elle est mémorisée. La vidéo a exactement ses dimensions, et la bulle y est placée relativement à la zone. Pendant l'enregistrement, un contour pointillé, non filmé, la rappelle.
- Le micro affiche un vumètre et l'option « Réduire le bruit de fond ».
- **Raccourcis** : ⌥⇧1 à 4 (Mac) ou Ctrl+Maj+1 à 4 ouvrent la barre sur un mode. ⌥⇧R ouvre la barre, ou arrête l'enregistrement en cours.
- Le lanceur ne liste plus les vidéos récentes : la bibliothèque s'en charge. « Plus d'options » mène à la bibliothèque, aux captures d'écran et aux réglages ; le lot 4 le complètera.
- La CI lance un gestionnaire de fenêtres léger (openbox) sous Xvfb : sans lui, aucune fenêtre ne peut être choisie dans le test du mode Fenêtre.

## 4 décembre 2026 — Bulle caméra réglable (lot 3 de l'enregistreur)

**Réalisé :**
- **Taille continue** : un curseur au-dessus de la bulle, de 96 à 480 px, remplace les tailles S, M et L. La taille est mémorisée.
- **Formes** : rond, carré (coins arrondis), paysage 16:9 et portrait 9:16. Paysage et portrait ont la même surface qu'une bulle carrée de la même taille.
- **« Masquer la caméra »** : la bulle se réduit à un bouton « Afficher la caméra » et disparaît de la vidéo. Elle revient au prochain enregistrement.
- **Réglages de la bulle** (panneau au-dessus de la bulle, jamais filmé) :
  - forme ;
  - caméra, modifiable pendant l'enregistrement ;
  - filtre : Lumineux, Chaud, Froid, Noir et blanc ;
  - fond : flou léger ou fort, couleur proposée ou libre, image importée ;
  - effet miroir, le même réglage qu'à l'écran 9.
- **Même rendu** pour l'aperçu de la bulle et pour la vidéo : le même code (`capture/bubbleRender.ts`) dessine la bulle dans le worker de l'aperçu et dans celui du compositeur.
- **Fonds** : la personne est détourée par MediaPipe (modèle « Selfie Segmenter », Apache 2.0). Le moteur WebAssembly (14 Mo) et le modèle (250 ko) sont **livrés avec l'application** : rien n'est téléchargé, tout fonctionne hors connexion.
  - Une image importée est copiée dans le profil (`fonds/`).
  - Sans accélération graphique (WebGL), le panneau indique que les fonds ne sont pas disponibles ; la caméra reste filmée normalement.
- Licences : voir `docs/LICENCES-TIERS.md` (`MEDIAPIPE.txt` joint à l'installateur).

## 4 décembre 2026 — Notes de l'orateur, fond et réglages d'enregistrement (lot 4 de l'enregistreur)

**Réalisé :**
- **Menu « … » de la barre** :
  - Notes de l'orateur ;
  - Fond (le choix actuel est rappelé) ;
  - Réglages d'enregistrement ;
  - puis Bibliothèque, Capture d'écran et Réglages, comme avant.
- **Notes de l'orateur** :
  - fenêtre flottante, au premier plan, redimensionnable ;
  - **protégée de la capture**, comme la bulle (macOS, Windows 10 2004 et plus) ;
  - on la déplace par son en-tête ;
  - texte libre : une ligne qui commence par « # » devient un titre ;
  - lecture en **défilement automatique**, avec une vitesse de 1 à 10 et une pause ;
  - texte et vitesse sont gardés dans le profil (`notes.json`) ;
  - on l'ouvre depuis « … », ou pendant l'enregistrement depuis la barre de contrôle (bouton « Notes de l'orateur »).
- **Fond derrière une fenêtre ou une zone** :
  - la vidéo devient une image **16:9** et la source y est posée au centre, à sa taille, sans être réduite (sauf au-delà de la qualité choisie) ;
  - réglages : marge de 0 à 20 % et coins arrondis de 0 à 48 px, avec une ombre douce ;
  - fonds proposés :
    - quatre dégradés tirés des couleurs de Sargo Clip et de sa page de téléchargement (Craie, Papier, Ardoise, Braise) ;
    - blanc, gris, noir ;
    - couleur libre ;
    - image importée (copiée dans le profil, `fonds/`) ;
  - la taille de la vidéo est **fixée à la première image** : une fenêtre redimensionnée pendant l'enregistrement se réajuste dans le cadre ;
  - la bulle caméra est placée par rapport à la source ;
  - en mode Écran ou Caméra seule, le fond n'est pas utilisé et le panneau l'explique.
- **Réglages d'enregistrement**, dans la barre : compte à rebours et qualité vidéo. Ce sont les réglages de l'écran 9, synchronisés dans les deux sens, avec un lien « Tous les réglages… ».

**Reporté au lot 5** (ils dépendent de l'accès au système) : surligner les clics, son de l'ordinateur, masquer les icônes du bureau.

## 4 décembre 2026 — Son de l'ordinateur, clics surlignés, icônes du bureau (lot 5 de l'enregistreur)

**Réalisé** (réglages de l'onglet Enregistrement de l'écran 9, repris dans « … › Réglages d'enregistrement » ; désactivés par défaut, proposés seulement là où le système le permet) :
- **Son de l'ordinateur** (Windows ; macOS 13 et plus ; pas sous Linux) :
  - la fenêtre de capture demande un partage d'écran au système, dont seul le son est gardé : bouclage audio (`loopback`) d'Electron ;
  - sous macOS, il passe par ScreenCaptureKit, activé par les drapeaux Chromium `MacLoopbackAudioForScreenShare` et `MacSckSystemAudioLoopbackOverride` ;
  - le son est mélangé au micro par Web Audio, en une piste stéréo ;
  - s'il est refusé, le micro seul est enregistré.
- **Clics surlignés** (modes Écran et Zone) :
  - module natif `uiohook-napi`, chargé à la demande, hors de l'archive asar ;
  - chaque clic devient un cercle rouge animé (0,6 s), dessiné par le compositeur, donc aussi présent dans la vidéo ;
  - en mode Fenêtre, la position de la fenêtre n'est pas connue : les clics n'y sont pas surlignés, et le panneau le dit ;
  - sous macOS, le système demande l'autorisation « Surveillance de l'entrée » au premier enregistrement ; sans elle, les clics ne sont simplement pas surlignés.
- **Icônes du bureau masquées** (Windows, macOS) :
  - macOS : réglage `CreateDesktop` du Finder, puis redémarrage du Finder ;
  - Windows : bascule de la vue du bureau (commande « Afficher les icônes du bureau ») par PowerShell ;
  - rien n'est changé si les icônes étaient déjà masquées par l'utilisateur ;
  - un marqueur dans le profil les fait rétablir à l'arrêt, en quittant l'application, ou au lancement suivant après un plantage.
- **Licences** : libuiohook (LGPL v3) est compilée dans le module natif, livré séparément et remplaçable ; voir `UIOHOOK.txt` et `docs/LICENCES-TIERS.md`.

**À vérifier sur de vrais ordinateurs** (impossible sous Linux et Xvfb, où tournent les tests) :
- son de l'ordinateur sous Windows et macOS 13/14/15 ;
- autorisation « Surveillance de l'entrée » et position des clics sur un écran Retina ou à 125–150 % sous Windows ;
- icônes du bureau masquées puis rétablies, y compris après avoir quitté pendant un enregistrement.

## 4 décembre 2026 — Dessiner, flouter, rogner pendant l'enregistrement (lot 6 de l'enregistreur)

**Réalisé** (maquette de l'écran 2) :
- **Rogner la fin** (bouton « Revenir en arrière et rogner » de la barre d'enregistrement) :
  - l'enregistrement se met en pause ; le dialogue montre la dernière image et la forme d'onde du micro ;
  - un curseur choisit les secondes à retirer ; « Rétablir » les rend jusqu'à l'arrêt ;
  - les passages retirés sont coupés au transcodage (filtres `select`/`aselect` de ffmpeg), l'image et le son ensemble ;
  - le chronomètre de la barre ne compte que les passages gardés.
- **Dessiner à l'écran** (modes Écran et Zone) :
  - calque transparent sur l'écran enregistré, outils dans une petite barre en bas de l'écran ;
  - stylo, flèche, gomme ; rouge, noir, blanc ; ⌘/Ctrl+Z annule, Échap termine ;
  - le calque est protégé de la capture comme les autres outils : ses tracés sont transmis au compositeur, qui les dessine dans la vidéo. La capture d'une fenêtre transparente n'est pas fiable d'un système à l'autre ;
  - en mode Écran, l'image passe donc toujours par le compositeur, pour que le dessin puisse commencer à tout moment.
- **Zones floutées** (modes Écran et Zone ; une fenêtre bouge, ses pixels aussi) :
  - « … › Flou » : on trace jusqu'à 8 zones sur l'écran, chacune retirable ;
  - le compositeur redessine la source floutée sous chaque zone, avec un voile gris (maquette) ;
  - un contour signale les zones pendant l'enregistrement, hors de la vidéo.

## 4 décembre 2026 — Studio : fond de bureau, caméra en direct, barre en icônes (retour d'essai)

**Demandé par Sargo Digital après un essai :** dès l'ouverture, on doit voir que l'on est dans Sargo Clip et pouvoir se placer avant d'enregistrer ; la barre ne montre que des icônes.

**Décidé :**
- le fond de bureau **apparaît dans la vidéo** en mode Écran (la vidéo montre ce que l'on voit) ;
- fond par défaut : **dégradé Braise** (`settings.studio`, réglable, « Aucun » le retire).

**Réalisé :**
- **Fond de bureau** (route `/enregistreur/fond`) :
  - fenêtre plein écran **sous toutes les fenêtres**, sans souris ni clavier, absente de la barre des tâches ;
  - affichée tant que la barre de lancement est ouverte, puis pendant le compte à rebours et l'enregistrement ;
  - macOS et Linux : type de fenêtre « desktop » ; Windows : placée sous les autres (`SetWindowPos`, `HWND_BOTTOM`) ;
  - Linux : la fenêtre reste focalisable, car une fenêtre non focalisable y échappe au gestionnaire de fenêtres et passe devant tout ;
  - choix dans la barre, bouton pastille « Fond d'écran » : Aucun, dégradés, couleurs, couleur personnalisée.
- **Caméra en direct dès l'ouverture** : la bulle s'ouvre avec la barre quand la caméra est active, sans enregistrer. Elle est replacée dans la zone en mode Zone.
- **Panneau de la bulle**, au pixel près des captures fournies :
  - curseur de taille en biseau ;
  - Réglages de la caméra (caméra, filtre, arrière-plan, miroir), formes (carré arrondi, rond, paysage, portrait), « Couper la caméra » ;
  - visible au survol de la bulle, hors de la vidéo ;
  - la bulle est centrée verticalement à gauche ; agrandie, elle reste dans l'écran.
- **Fenêtre au survol** (route `/enregistreur/fenetres`) :
  - la fenêtre sous le curseur est entourée, le reste voilé, son nom affiché ; clic = choisie, Échap = annuler ; au clavier, une liste de boutons ;
  - liste des fenêtres dans l'ordre d'empilement, **sans nouvelle dépendance** : macOS `CGWindowListCopyWindowInfo` (JavaScript for Automation), Windows `EnumWindows` (PowerShell). Correspondance avec `desktopCapturer` par l'identifiant `window:<n>:0` ;
  - Linux ou échec : le choix par vignettes reste.
- **Barre en icônes seules** : modes et Enregistrer (pastille rouge ronde) sans texte visible ; nom accessible et infobulle au survol et au focus.

**Limites connues :**
- le fond et le choix au survol couvrent l'écran de la barre (un seul écran pour l'instant) ;
- le choix au survol est à vérifier sur un vrai Mac et un vrai PC (il ne se teste pas sous Linux).

## 4 décembre 2026 — Zoom sur les clics (lot 7 de l'enregistreur)

**Décidé par Sargo Digital :**
- les zooms sont **proposés au montage** : la vidéo enregistrée reste telle quelle ; ils s'appliquent par « Enregistrer et quitter » et restent réversibles (« Revenir à l'original ») ;
- le réglage **« Zoom sur les clics » est désactivé par défaut** : rien n'est noté et aucune autorisation n'est demandée tant qu'il n'est pas activé.

**Réalisé :**
- **Pendant l'enregistrement** (modes Écran et Zone, réglage activé) :
  - chaque clic est noté avec son instant (pauses exclues) et sa place dans l'image, fond 16:9 compris en mode Zone ;
  - les clics des passages rognés sont retirés, les suivants décalés ;
  - fichier `clics/<id>.json` dans le profil de l'application, supprimé et dupliqué avec la vidéo ;
  - sous macOS, l'autorisation « Surveillance de l'entrée » est la même que pour « Surligner les clics ».
- **Au montage** (« Couper et assembler », écran 5) :
  - à la première ouverture, une piste **« Zooms »** sous les clips est préremplie : clics à moins de 1,5 s regroupés, zoom de 0,5 s avant le premier clic à 1,5 s après le dernier, ×1,5, centré sur les clics et borné à l'image ;
  - chaque zoom se choisit, se rallonge ou se raccourcit par ses poignées, change de niveau (×1,25, ×1,5, ×2), se supprime ; un clic sur l'aperçu place son centre ;
  - « Ajouter un zoom » (à la tête de lecture, 2 s) et « Proposer les zooms des clics » ;
  - annuler et rétablir couvrent les zooms ; une fois le montage enregistré, les zooms ne sont plus proposés d'office ;
  - aperçu sans rendu, avec la même courbe que le rendu (montée et descente de 0,4 s).
- **Rendu** : filtre `zoompan` de ffmpeg sur la vidéo d'origine, en temps source, avant le découpage ; les clips ajoutés ne sont pas zoomés.
- Accessibilité : le nom des boutons de clip commence par leur texte visible (« Clip 1 · 0:13, … »).

**Limites connues :**
- la bulle caméra fait partie de l'image enregistrée : elle est agrandie avec le reste pendant un zoom ;
- pas de zoom sur les clics en mode Fenêtre (la fenêtre peut bouger) ni en Caméra seule.

## 4 décembre 2026 — Chapitres, tags et repères (lot 8)

**Choix retenus :**
- les chapitres sont **saisis à la main** ou viennent des **repères** posés pendant l'enregistrement. Leur génération automatique (comme le résumé) dépend toujours de la décision sur l'IA (`docs/QUESTIONS_OUVERTES.md`) : rien n'est généré ;
- un chapitre est placé sur la **vidéo d'origine** (comme les zooms du lot 7) : un montage le déplace ou le masque s'il tombe dans un passage coupé, « Revenir à l'original » le retrouve ;
- chapitres et tags sont rangés dans l'index de la bibliothèque. Les modifier ne change pas la date de la vidéo ni ne recharge le lecteur.

**Réalisé :**
- **Pendant l'enregistrement** :
  - bouton **« Ajouter un repère »** dans la barre de contrôle (compteur et annonce « Repère N ajouté ») ;
  - raccourci **⌥⇧M** (Mac) ou **Ctrl+Maj+M**, pris seulement pendant l'enregistrement, puis rendu aux autres applications ;
  - pauses exclues, repères des passages rognés retirés. Les repères deviennent les chapitres « Repère 1 », « Repère 2 »… de la vidéo.
- **Page vidéo (écran 3)**, section « Chapitres » de la maquette :
  - un clic sur un temps y amène la lecture ; le chapitre en cours est en gras ;
  - « Ajouter un chapitre à m:ss » (position de lecture), « Modifier » (titres, suppression), « Copier les chapitres ». La copie donne « 0:00 Titre », un chapitre par ligne, avec « 0:00 Introduction » ajouté si besoin, prêt pour une description de vidéo ;
  - lecteur : frise découpée en chapitres et titre du chapitre en cours, comme la maquette.
- **Tags** :
  - « # ajouter un tag » sous les chapitres, avec les tags existants proposés ;
  - forme enregistrée : sans « # », en minuscules, espaces remplacés par des tirets, 32 caractères et 20 tags au plus ;
  - un tag mène à la bibliothèque filtrée (`?tag=`). La bibliothèque affiche des puces « Filtrer par tag ».
- **Recherche ⌘K (écran 10)** : elle trouve aussi les tags (« #démo » ne cherche que les tags) et les titres de chapitres. Ctrl/⌘+Entrée ouvre la vidéo au début du chapitre.
- **Dupliquer** une vidéo montée : ses chapitres passent au temps de la copie.
- **Copie de texte** par le processus principal (`app.copyText`) : elle marche même quand la fenêtre n'a pas le focus.

## 4 décembre 2026 — Formats de partage (lot 9)

**Choix retenus :**
- les nouveaux formats sont dans la boîte **« Partager la vidéo »** (Seg « Format ») ; chaque fichier est préparé une fois, puis gardé en cache comme les versions originale et 720p ;
- **verticale 9:16 et carrée** : recadrage à la résolution d'origine (1920 px de haut au plus), sans agrandir. Cadrage au choix : centre, gauche, droite, ou **image entière** sur un fond flou de la même vidéo ;
- **sous-titres incrustés** : rendus par FFmpeg (libass) avec le style de l'écran 4 (préréglage, position, taille, longueur des lignes) et la police Inter livrée avec l'application. Le cache suit les modifications des sous-titres ;
- **GIF** : 10 s à partir de la position de lecture, 480 px de large, 12 images/s, palette optimisée, avec le filigrane, sans carton de fin ni son ;
- **audio seul** : AAC 160 kb/s en M4A, sans mention Sargo Digital (pas d'image) ;
- les formats vidéo gardent le filigrane et le carton de fin de 3 s (décision du 3 déc.).

**Limites connues :**
- la police embarquée couvre l'alphabet latin : les sous-titres en d'autres écritures (cyrillique, arabe, CJK…) ne s'affichent pas dans le fichier incrusté ; le fichier `.srt` reste disponible ;
- recadrer en 9:16 garde un tiers de l'image : « Image entière » convient mieux aux démonstrations d'écran.

## 4 décembre 2026 — Qualité du son (lot 10)

**Choix retenus :**
- **pas de nouveau composant** : la réduction du bruit renforcée et le volume harmonisé utilisent des filtres de FFmpeg, déjà livré (`afftdn`, `loudnorm`). RNNoise, envisagé, demandait un module WebAssembly et un modèle de plus à livrer ; les filtres de FFmpeg donnent déjà les résultats mesurés ci-dessous ;
- **réduction du bruit renforcée** : appliquée à la conversion de la prise quand « Réduire le bruit de fond » est actif, en plus de la réduction du navigateur : coupe sous 80 Hz, puis débruitage FFT qui suit le bruit de fond (jusqu'à 24 dB). Mesures : un souffle à −48 dB descend sous −65 dB, la voix garde son niveau. Elle n'est **pas** appliquée quand le son de l'ordinateur est enregistré (la musique serait abîmée), ni sans micro ;
- **volume harmonisé** des fichiers partagés (vidéos de tous formats et audio M4A) : −16 LUFS, crêtes à −1,5 dB. La vidéo de la bibliothèque n'est pas modifiée ;
- **alerte « Micro muet ? »** : après 8 s de silence numérique (sous −70 dBFS environ), seuil choisi pour ne pas se déclencher quand la personne se tait dans une pièce calme. L'alerte ne bloque rien et disparaît dès que le son revient.

**Réalisé :**
- barre de contrôle : vu-mètre du micro (5 barres, `role="meter"`) et alerte annoncée (`role="alert"`) ;
- le niveau du micro seul (sans le son de l'ordinateur) est transmis par la fenêtre de capture toutes les 200 ms ;
- les fichiers déjà préparés pour le partage sont refaits une fois (révision de la mention : 3).

## 4 décembre 2026 — Images de fond fournies

**Demande :** ajouter cinq images de fond transmises par Sargo Digital, au format horizontal.

**Choix retenus :**
- les cinq images (Trame, Ciel, Acier, Pêche, Nuit) sont **livrées avec l'application** (`renderer/src/assets/fonds/`) : elles fonctionnent hors connexion ;
- reçues en portrait, elles ont été **tournées d'un quart de tour** puis recadrées en **1920 × 1080** (JPEG, 2 Mo en tout) ;
- elles s'ajoutent, dans un groupe « Images », aux panneaux « Fond » (derrière une fenêtre ou une zone, dans la vidéo) et « Fond d'écran » (fond du studio) ; les dégradés, couleurs et l'image personnelle restent disponibles ;
- l'image couvre le cadre sans déformation ; en attendant son chargement, une teinte proche de l'image est affichée.

**Réalisé :** remplissage `preset` dans `shared/backdrop.ts` (validé à la lecture des réglages), dessin par le compositeur, fond CSS du studio, tests unitaires et de bout en bout (image décodée en 1920 × 1080, pixels de l'image « Nuit » dans la vidéo).

**Mise à jour (4 déc. 2026, retour d'essai) :** agrandies telles quelles, les images d'origine (540 à 900 px de large) étaient floues. Elles sont **reconstruites en 3840 × 2160** à partir des originaux : même cadrage, mêmes couleurs, même dessin de trame (chaque point de l'original est redessiné à bord net), grain recréé avec la même intensité. L'écran 4K et les vidéos en 4K les affichent sans perte. 10 Mo en tout.

**Mise à jour (5 déc. 2026, retour d'essai de la 1.2.2) :** les images reconstruites sont jugées trop grossières (points de trame trop gros). Décision : **les images d'origine, pixel pour pixel**, à leurs dimensions d'origine. Voir la section du 5 décembre ci-dessous.

## 4 décembre 2026 — Studio : retour d'essai sur Mac (fond, fenêtres, caméra seule)

**Constats de l'utilisateur, avec des captures d'un autre enregistreur comme référence de comportement :**
- les icônes du bureau restaient visibles par-dessus le fond ;
- le mode Fenêtre ne réagissait pas ;
- le mode Caméra seule ne montrait que la petite bulle.

**Décisions (4 déc.) :** reprendre les comportements de cet enregistreur, mais avec le design de Sargo Clip (tokens de `design/`, textes en français). On ne copie pas l'identité visuelle d'un autre produit.

**Réalisé :**
- **Fond (macOS)** : la fenêtre n'est plus de type « desktop », qui la plaçait sous les icônes. Elle est au niveau des fenêtres normales − 1 : sous toutes les applications, mais au-dessus des icônes et des widgets du bureau, qu'elle cache. Elle n'apparaît pas dans Mission Control. Rien ne change sous Windows, où le fond couvrait déjà les icônes, ni sous Linux.
- **Choix de la fenêtre** :
  - plus de voile sur l'écran ;
  - la fenêtre survolée est entourée, avec au centre un bouton noir « Choisir « nom » » (point rouge d'enregistrement) ;
  - le script macOS donne ses options en clair, car les constantes de CoreGraphics ne sont pas toujours exposées à JavaScript for Automation ;
  - toute erreur ramène la barre et ouvre le choix par vignettes, au lieu de ne rien faire.
- **Caméra seule** :
  - avant l'enregistrement, un grand aperçu remplace la bulle : image 16:9 à la moitié de la largeur de l'écran (960 px au plus), centrée au-dessus de la barre, avec la pastille « Caméra seule » ;
  - « Plein écran » l'étend à tout l'écran, la barre restant devant ; « Quitter le plein écran » ou Échap le ramène ;
  - l'aperçu se ferme au compte à rebours ; la vidéo enregistre toujours la caméra telle quelle.

**À vérifier sur un vrai Mac** (ne se teste pas sous Linux) : le niveau du fond et le choix au survol. Si le mode Fenêtre ne réagit toujours pas, il faut le journal de l'application lancée depuis le Terminal.

## 5 décembre 2026 — Retour d'essai de la 1.2.2 : choix de fenêtre, bulle, fonds

**Constats de l'utilisateur (Mac) :**
- le choix de la fenêtre au survol affichait une page blanche : les contours des fenêtres apparaissaient, mais pas leur contenu ;
- après le choix, rien n'indiquait quelle fenêtre allait être enregistrée ;
- dans la bulle, le bouton marche/arrêt n'était pas compris (il coupait la caméra) ;
- les fonds reconstruits étaient trop grossiers.

**Cause de la page blanche :** la fenêtre du choix (et l'aperçu Caméra seule) ne figurait pas dans la liste des fenêtres à fond transparent du renderer : le fond blanc de la page couvrait l'écran. Aucun test ne le voyait, Linux ne listant pas les fenêtres du système.

**Décisions (5 déc.) :**
- après le clic, la fenêtre choisie **garde sa taille et sa place** : un contour et son nom restent affichés autour d'elle jusqu'à l'enregistrement (pas de redimensionnement, qui demanderait l'autorisation « Accessibilité » de macOS) ;
- le bouton marche/arrêt de la bulle est **retiré** : la caméra se coupe depuis la barre ;
- les fonds sont **les images d'origine, pixel pour pixel**.

**Réalisé :**
- **Choix de la fenêtre** :
  - fenêtres du choix, du repère et de l'aperçu Caméra seule ajoutées aux routes transparentes : l'écran et ses fenêtres restent visibles ;
  - la fenêtre survolée est teintée (encre à 24 %) et entourée, avec « Choisir « nom » » au centre ;
  - une fois choisie : fenêtre « repère » transparente, sans souris et protégée de la capture, contour noir de 3 px juste autour de la fenêtre (liseré blanc) et nom dans une pastille à cheval sur le bord du haut (`windowMarkBounds`, `main/layout.ts`) ;
  - le repère suit la fenêtre (position relue chaque seconde), disparaît si elle est fermée ou réduite, si l'on change de mode, et au compte à rebours ;
  - test de bout en bout : sous Linux, le test peut fournir la liste des fenêtres (les siennes, avec leur cadre) pour vérifier la transparence, la teinte, le repère et son suivi.
- **Bulle** : bouton marche/arrêt retiré (« Couper la caméra » avant l'enregistrement, « Masquer la caméra » pendant), avec l'appel `bubble:cameraOff` devenu inutile.
- **Fonds** : les cinq images reçues, tournées d'un quart de tour **sans recompression** (PNG, pixels identiques à l'original, vérifié), à leurs dimensions d'origine : Trame 1308 × 736, Ciel 1200 × 675, Acier 1280 × 720, Pêche 1599 × 899, Nuit 1080 × 540. 6 Mo en tout. Elles couvrent le cadre sans déformation ; agrandies dans la vidéo, elles sont interpolées au mieux (`imageSmoothingQuality: 'high'`).

**À vérifier sur un vrai Mac :** l'écran reste visible pendant le choix, et le repère suit la fenêtre choisie.

## 5 décembre 2026 — Landing page : nouvelle structure

**Demande de l'utilisateur :** reprendre la structure de la landing d'un enregistreur vidéo connu (références relevées sur Mobbin), « pixel perfect, adapté à nous ».

**Décision :** on reprend **la structure et le rythme** de cette landing (proportions, ordre des sections, pastilles, rangées alternées), **pas son identité** : ni son nom, ni son logo, ni ses textes, ni ses images. Palette, polices et textes restent ceux de Sargo (`design/tokens.json`, section `landing`). Même règle que pour l'application (« comportements de référence, design Sargo »).

**Réalisé (`web/landing`) :**
- **Barre de navigation** de 72 px collée en haut, fond blanc translucide : liens (Comment ça marche, Fonctionnalités, L'interface, FAQ), pastille claire « Code source », pastille rouge « Télécharger gratuitement ». Sous 1 120 px, les liens sont masqués ; sous 640 px, « Code source » aussi.
- **Hero centré** : phrase d'appel rouge, titre « Une vidéo plutôt qu'une réunion », accroche, bouton de 56 px, mention « Pour Windows et Mac ». Dessous, un **grand visuel** sur le fond **Pêche** de l'application (converti en WebP, 83 Ko) : fenêtre, barre d'enregistrement verticale (arrêt, chrono, pause, recommencer, supprimer), bulle caméra avec REC, notification « Sous-titres prêts ».
- **Comment fonctionne Sargo Clip** : quatre rangées alternées (visuel de 560 × 440 px / texte), enregistrer, couper, sous-titrer, partager, chacune avec deux points détaillés.
- **Fonctionnalités** : grille 3 × 2 sur fond papier (dessin à l'écran, zoom sur les clics, bulle caméra, chapitres, captures annotées, son).
- **L'interface** : bandeau encre, onglets **verticaux** à gauche (flèches haut/bas en plus de gauche/droite), écrans de l'application à droite (inchangés). Sous 960 px, les onglets passent en ligne.
- **Pourquoi Sargo Clip** : « Local. Gratuit. Ouvert. », quatre engagements et un dossier « Vidéos › Sargo Clip ».
- **Téléchargement**, **FAQ** (centrée) et **pied de page** (clair, en colonnes) gardent leur fonctionnement : choix du système, lien direct ou formulaire selon `VITE_LEAD_ENDPOINT`, pages légales selon `VITE_PAGES_LEGALES`. Un dernier appel « Filmez. Partagez. Sous-titrez. » précède le pied de page.
- Les visuels sont dessinés à taille fixe puis réduits à la largeur disponible (`data-fit`, `--w`/`--h`, `src/main.ts`) : mêmes proportions du téléphone au grand écran. Ils sont décoratifs (`aria-hidden`).
- Pages légales : pied de page clair, comme la landing.
- Tests (`e2e/landing.spec.ts`) : hero, barre collée de 72 px, mise à l'échelle des visuels sur téléphone, onglets verticaux au clavier ; axe, 360 px sans défilement horizontal et absence de nom de concurrent restent vérifiés.

La maquette `design/landing/Landing.dc.html` n'est pas modifiée ; elle ne décrit plus la mise en page en ligne.

## 5 décembre 2026 — Landing page : coins plus droits, textes centrés sur le résultat

**Demandes de l'utilisateur :** « réduis la courbure des bords des éléments, ça fait trop IA » et « vends le trou dans le mur, pas la perceuse ».

**Rayons :** grandes cartes (hero, rangées, téléchargement, dernier appel) de 32-40 px à **12 px** ; fenêtres, cartes, onglets, FAQ et boutons (y compris les pastilles) à **8 px** ; champs et petits éléments à 6 px. Les cercles (bulle caméra, icônes) restent ronds. Les écrans de l'application montrés dans « L'interface » gardent les rayons réels de l'app.

**Textes :** chaque section parle de ce que l'on gagne, les fonctions servent de preuve.
- Hero : « Moins de réunions, moins de malentendus », « Expliquez une fois. Tout le monde comprend. »
- Rangées « Ce qui change dans votre semaine » : annuler la réunion en gardant l'information, paraître sûr de soi même à la troisième prise, être compris sans le son, un message qui arrive tel qu'on l'a pensé.
- La grille de fonctionnalités devient **« Pour qui ? »** : six cas d'usage relevés dans les études publiées par les outils du marché (équipes à distance, formation et intégration, support client, bugs et retours, vente et démonstration, enseignement). Aucun chiffre de ces études n'est repris sur la page : ils viennent des éditeurs eux-mêmes et ne concernent pas Sargo Clip.
- « Montrez tout. Rien ne sort sans vous. » : le fonctionnement local présenté comme un bénéfice (contenus confidentiels, hors connexion, rien à demander au service informatique, gratuit).
- Dernier appel : « Votre prochaine réunion peut être une vidéo. »

## 5 décembre 2026 — Landing page : reprise de la page « Dites-le en vidéo »

**Demande de l'utilisateur :** reproduire « pixel perfect, adapté à nous » une capture de l'ancienne landing d'un enregistreur vidéo connu, puis « utilise des images de visage libres de droit pour les bulles » et « ajoute des vrais émojis ».

**Repris de la référence (mesures relevées sur la capture, contenu ramené à 1 072 px de large) :** barre de 80 px ; titre de 72 px avec un trait rouge à main levée sous le dernier mot ; bouton de 56 px avec halo ; grand visuel (fenêtre de présentation annotée, barre d'outils, bulle caméra, téléphone) ; bandeau d'engagements ; « Reprenez la main sur votre temps » en deux rangées avec encadré « Le saviez-vous ? » ; « Simple et rapide » avec la fenêtre de l'application à gauche et une liste d'onglets à droite (seul l'onglet choisi montre sa description) ; bandeau de couleur pleine largeur avec visages et réactions qui débordent ; grille de 3 × 2 cartes ; « Sargo Clip fonctionne là où vous travaillez » sur une tache de couleur ; pied de page de couleur en colonnes.

**Adapté à Sargo :**
- Textes en français, centrés sur le résultat (« Dites-le en vidéo », « Montrez-vous, faites-vous comprendre »). Les deux chiffres des encadrés sont des ordres de grandeur connus (vitesse de parole et de frappe) ou une fonction de Sargo Clip, pas une statistique d'éditeur.
- Bleu et corail de la référence → rouge Sargo (`--red-hover`, texte blanc ≥ 4,5:1) ; papier pour les fonds clairs ; rayons de 6-8 px.
- **Logos de clients** → bandeau d'engagements (open source, Apache 2.0, 100 % local, hors connexion, sans compte, sans abonnement) : Sargo Clip n'a pas de clients à citer.
- **Tweets d'utilisateurs** → six cartes « Six façons de vous en servir dès demain » : aucun témoignage inventé.
- **Logos Windows / Apple / Chrome / iOS** → icônes génériques (écran, ordinateur portable) ; le choix du système, le lien direct ou le formulaire restent ceux de la page précédente.
- **Visages** : 8 photos de la licence Unsplash (usage commercial gratuit, sans mention obligatoire), issues du jeu de données officiel « Unsplash Lite », recadrées sur le visage, en WebP 320 px (5 à 20 Ko). Crédits : `web/landing/src/assets/visages/CREDITS.md`. Aucun nom ni témoignage n'y est associé.
- **Réactions** : Fluent Emoji 3D de Microsoft (MIT), en WebP 96 px dans `web/landing/src/assets/emojis/` : rendu identique sur tous les systèmes.
- Tout est servi par le site : aucun appel à Unsplash ni à un autre service quand la page s'affiche.
- Les écrans de l'application (Enregistreur, Sous-titres, Bibliothèque) sont ceux de `design/`, inchangés ; l'onglet ouvert par défaut est l'Enregistreur.
- Le fond Pêche (`fond-peche.webp`) n'est plus utilisé : retiré.

**Limite :** la capture de référence fait 462 px de large ; les mesures sont précises à quelques pixels près.

## 5 décembre 2026 — Landing page : blanc, noir et rouge, sans beige

**Demande de l'utilisateur :** « n'utilise pas de beige. Je veux du blanc, du noir et du rouge, puis des variantes de ces trois couleurs. »

**Réalisé (`web/landing/src/styles.css`) :** les fonds « papier » et les gris chauds deviennent des gris neutres (nuances de noir) : fonds clairs `#f5f5f5` / `#e5e5e5` / `#fafafa`, filets `#d4d4d4` / `#e5e5e5`, texte secondaire `#404040`, texte discret `#666666` (≥ 5:1 sur `#f5f5f5`), noir `#0a0a0a`. Rouges inchangés (`#e5352b`, `#cc2a21`, `#f0796f`). Le point « prêt » vert de l'écran Sous-titres passe au noir. Les photos des visages et les émojis gardent leurs couleurs naturelles.

`design/tokens.json` (section `landing`) n'est pas modifié et garde la palette d'origine : la landing en ligne suit désormais cette décision.

## 5 décembre 2026 — Landing page : retour du fond Pêche

**Demande de l'utilisateur :** « utilise le fond coloré orange, j'aime bien, ça ajoute une touche originale. »

**Réalisé :** le fond **Pêche** de l'application (dégradé orange et rouge sur gris, `web/landing/src/assets/fond-peche.webp`, 83 Ko) revient à deux endroits : derrière le grand visuel du hero (panneau de 1 072 × 620 px, coins de 12 px, halo rouge) et dans la tache de la section Téléchargement. Seule exception assumée à la palette blanc / noir / rouge ; le reste de la page n'est pas modifié.

## 5 décembre 2026 — Un « × » pour fermer les petits panneaux d'édition

**Demande de l'utilisateur :** « ajoute pour les petits composants un "x" pour fermer les éléments que j'ouvre pour modifier ».

**Réalisé :** nouveau composant `CloseButton` (`packages/ui`) : bouton fantôme de 32 px avec l'icône `IconClose`, nom accessible et info-bulle (« Fermer » par défaut). `Dialog` l'utilise pour sa croix. Ajouté à :
- bulle caméra : panneau « Réglages de la caméra » (titre + ×, le focus revient au bouton des réglages) ;
- barre de lancement : tous les panneaux (écran ou fenêtre, caméra, micro, fond d'écran, fond, réglages d'enregistrement, « Plus d'options », qui reçoit un titre) — « Fermer le panneau », distinct du × de la barre ;
- montage : réglages du zoom choisi (× et Échap désélectionnent le zoom) ;
- page vidéo : modification des chapitres (« Terminer la modification des chapitres »), saisie d'un tag (« Annuler le nouveau tag », sans l'ajouter) ;
- recherche dans la transcription (page vidéo et montage) : × et Échap ;
- dialogues « Renommer la vidéo », « Déplacer vers un dossier », « Nouveau dossier », « Transcrire à nouveau ? » et « Découper une vidéo ».

Non modifiés : les menus d'actions (fermés en choisissant, Échap ou clic à côté), les confirmations de suppression (bouton « Annuler »), la barre d'outils de dessin (bouton « Terminé ») et les fenêtres qui avaient déjà leur ×.

## 6 décembre 2026 — Application traduite : socle multilingue, français source, anglais

**Demande de l'utilisateur :** « met le projet en anglais, espagnol, etc toutes les langues du monde. » Précisions : l'application, la landing page, la documentation et le README ; une quarantaine de langues ; traductions rédigées par Claude, avec une note invitant les locuteurs natifs à proposer des corrections.

**Choix :**
- Le **français reste la langue source** (maquettes, cahier des charges) et la langue de secours : une clé absente d'une traduction s'affiche en français.
- Socle maison sans dépendance (`apps/desktop/src/shared/i18n`) : `t('espace.cle', { variables })`, pluriels CLDR (`Intl.PluralRules`), dates, nombres, tris et casse selon la langue (`Intl`). Les catalogues sont typés à partir du français : TypeScript refuse une traduction incomplète, et `i18n.test.ts` vérifie les clés, les variables et les formes de pluriel de chaque langue.
- Le français est inclus dans l'application ; les autres langues sont chargées à la demande. Tout reste hors connexion.
- Langue choisie par le processus principal : Réglages › Général › Langue (« Langue de l'ordinateur » par défaut), sinon la langue du système, sinon l'anglais. Le changement s'applique au redémarrage (bouton « Redémarrer »). Les tests de bout en bout tournent en français ; `SARGO_LOCALE` force une langue.
- Les traductions ne sont pas relues par des locuteurs natifs : `docs/TRADUCTION.md` l'indique et explique comment proposer une correction.

**Découpage :** 1) socle, extraction de tous les textes français, anglais, sélecteur de langue (cette étape) ; 2) les 38 autres langues de l'application, dont l'arabe, l'hébreu et le persan (de droite à gauche) ; 3) landing page multilingue ; 4) README et notes de version traduits.

**Limites connues :** le filigrane et le carton de fin incrustés dans les vidéos partagées sont des images pré-rendues en français (`scripts/marque.mjs`) ; les tags restent en minuscules indépendamment de la langue ; les textes déjà enregistrés (titres par défaut des vidéos existantes) gardent la langue de leur création.

## 6 décembre 2026 — Application traduite : 40 langues, dont 3 écrites de droite à gauche

**Suite de la décision précédente.** L'application est proposée en 40 langues :
- **Europe occidentale :** français, anglais, espagnol, portugais (Brésil et Portugal), allemand, italien, néerlandais.
- **Langues nordiques :** suédois, danois, norvégien bokmål, finnois.
- **Europe centrale et orientale :** polonais, tchèque, slovaque, hongrois, roumain, bulgare, croate, serbe (cyrillique), slovène, russe, ukrainien.
- **Pays baltes :** estonien, letton, lituanien.
- **Méditerranée et Moyen-Orient :** grec, turc, arabe, hébreu, persan.
- **Asie :** hindi, thaï, vietnamien, indonésien, malais, japonais, coréen, chinois simplifié et traditionnel.

**Traductions :**
- Rédigées par Claude à partir du français (l'anglais servant de contrôle), sans relecture par des locuteurs natifs. `docs/TRADUCTION.md` invite à proposer des corrections.
- Chaque langue suit les usages des logiciels de bureau localisés (tutoiement ou vouvoiement, guillemets, noms des touches) et fournit toutes ses formes de pluriel (par exemple six en arabe, quatre en russe ou en polonais).
- `i18n.test.ts` vérifie chaque langue : mêmes clés, mêmes variables, pluriels complets.

**Langues écrites de droite à gauche (arabe, hébreu, persan) :** la page passe en `dir="rtl"`.
- Les marges, alignements et positions de l'interface utilisent des propriétés logiques (`margin-inline-start`…) : rien ne change en français.
- Les icônes orientées (chevrons, flèches, annuler/rétablir) et l'interrupteur sont retournés.
- Les frises de lecture, de montage, de sous-titres et de rognage restent de gauche à droite, comme dans les lecteurs vidéo.
- Les raccourcis clavier s'affichent dans l'ordre du clavier (« Ctrl K »).
- Les zones de l'écran (sélection, flou, bulle) gardent leurs coordonnées physiques.

**Liste des langues :** dans Réglages, les langues sont classées par ordre alphabétique de leur nom (alphabet latin, puis les autres écritures).

**À corriger dans la source française (relevé pendant la traduction, non modifié ici) :** quelques textes datent de la version avec serveur et ne correspondent plus à l'application locale.
- « effacés du serveur » ;
- « Lien désactivé pour les clients » ;
- « restent accessibles par leur lien », qui contredit « son lien ne fonctionne plus » ;
- « Inviter des collègues » et « changer d'espace de travail ».

Ils sont traduits tels quels pour garder toutes les langues alignées. Corrigés ensuite dans les 40 langues : voir « Textes hérités du serveur corrigés ».

## 6 décembre 2026 — Landing page dans les 40 langues de l'application

**Choix :** la page française (`web/landing/index.html`) reste la source.

**Pages générées :**
- Au build, `web/landing/i18n/pages.ts` génère une page par langue (`en/`, `es/`, `ar/`…) à partir des traductions `web/landing/i18n/<langue>.json`.
- Les textes à traduire sont repérés automatiquement dans le HTML, sans attribut à ajouter. Les balises doivent être reprises à l'identique.
- Un texte français modifié sans traduction fait échouer le build.
- Les messages écrits par le script (erreurs du formulaire, remerciement) sont dans `src/textes.ts`.

**Choix de la langue :**
- Le pied de page propose les 40 langues ; le choix est retenu par le navigateur.
- La page française envoie le visiteur vers la langue de son navigateur (l'anglais à défaut), sauf s'il a déjà choisi une langue.
- Liens `hreflang` entre toutes les pages pour les moteurs de recherche.

**Droite à gauche :** arabe, hébreu et persan en `dir="rtl"`, avec des marges et alignements logiques.

**Ce qui ne change pas :**
- Les pages légales restent en français.
- Le message « N champs sont à corriger » devient « Champs à corriger avant le téléchargement : N. », une tournure qui ne dépend pas des règles de pluriel.

**Traductions :** rédigées par Claude, sans relecture par des locuteurs natifs. Les libellés des maquettes reprennent ceux de l'application dans chaque langue.

## 6 décembre 2026 — Textes hérités du serveur corrigés

**Contexte :** quatre textes dataient de la version avec serveur (décision du 2 déc. 2026). Ils sont corrigés en français, puis dans les 39 autres langues.

| Endroit | Avant | Après |
| --- | --- | --- |
| Archives, bandeau | « … et son lien ne fonctionne plus, mais elle n'est jamais effacée. » | « Une vidéo archivée disparaît de la bibliothèque mais reste sur votre ordinateur. » |
| Archives, ligne d'une vidéo | « Lien désactivé pour les clients » | Retiré : la ligne garde « Archivée le … ». |
| Suppression définitive | « … seront effacés du serveur. » | « … seront effacés de votre ordinateur. » |
| Bibliothèque, filtre Archives vide | « Les vidéos archivées restent accessibles par leur lien… » | « Les vidéos archivées restent sur votre ordinateur, sans encombrer la bibliothèque. » |

- « Jamais effacée » est aussi retiré : avec une durée de conservation (Réglages › Données), les archives anciennes passent à la corbeille.
- « Inviter des collègues » et « changer d'espace de travail » sont retirés des catalogues de l'application : elle n'affiche pas la carte d'espace de travail. Le composant `SidebarWorkspace` reste dans `packages/ui`, avec ses textes français par défaut, pour le catalogue des composants.

## 7 décembre 2026 — Landing page : ordre des sections inspiré d'un enregistreur vidéo connu

**Demande de l'utilisateur :** reprendre la structure de la page d'accueil actuelle d'un enregistreur vidéo connu et supprimer ce qui n'est pas intéressant. Seul l'ordre des sections est repris : ni textes, ni images, ni logos de cette page.

**Nouvel ordre :** hero avec deux boutons (« Télécharger gratuitement », « Voir le code source ») et le grand visuel ; bandeau d'engagements ; « Simple et rapide » ; « Bien plus qu'un enregistreur d'écran » en trois rangées alternées (montage, partage, recherche dans les sous-titres) ; carte noire « Vos vidéos restent chez vous » ; quatre cas d'usage ; liste « Tout pour enregistrer et partager » sur deux colonnes ; téléchargement ; pied de page. Menu : Fonctionnalités, Pour qui ?, Confidentialité, Code source.

**Retiré :**
- « Reprenez la main sur votre temps » et ses encadrés « Le saviez-vous ? » : remplacés par les trois rangées, qui décrivent ce que fait l'application.
- Le bandeau rouge « Montrez-vous, faites-vous comprendre », ses cinq visages et ses réactions : les photos 4 à 8 et les Fluent Emoji quittent le dépôt (crédits et `docs/LICENCES-TIERS.md` mis à jour).
- La FAQ : ses réponses sont reprises dans la carte vie privée (local, sans compte), le hero (gratuit, open source) et la section téléchargement (systèmes).
- Les cartes Formation et Enseignement : quatre cas d'usage, comme la référence.

**Pas repris de la référence :** logos de clients, témoignages, blog, offre entreprise, bandeau d'intelligence artificielle (Sargo Clip n'a ni clients à citer, ni service en ligne).

**Écart avec `design/landing/` :** cette structure s'écarte de la maquette, à la demande de l'utilisateur ; les écrans de l'application montrés dans « Simple et rapide » restent ceux de `design/`.

**Traductions :** les 24 nouveaux textes sont traduits dans les 39 autres langues, sans relecture par des locuteurs natifs (voir `docs/TRADUCTION.md`).

## 7 décembre 2026 — Compte demandé après deux vidéos

**Décidé par Sargo Digital** (Daniel Fioriti, avec l'accord de Hugo Patti) : Sargo Clip reste gratuit et open source, mais sert aussi à connaître ses utilisateurs. Cette décision remplace « Pas de comptes » du 2 décembre 2026.

**Précisions d'Hugo (9 décembre 2026) :**
- Seuil : **2 vidéos** (`VIDEOS_SANS_COMPTE = 2`).
- Utilisateurs déjà équipés : s'ils ont déjà 2 vidéos ou plus, le compte est demandé **à la prochaine vidéo** — **pas de remise à zéro** du compteur.
- Les textes visibles de l'application **ne doivent pas contenir le mot « gratuit »** (ni ses équivalents) : écran d'activation (titre du type « Créez votre compte en une minute »), mention de marque (« Téléchargez le vôtre ») et texte de licence, dans les 40 langues — sans écrire d'équivalent.
- Enregistrements **et imports** comptent dans le décompte.

**Règle :**
- Les **deux premières vidéos** (enregistrées ou importées) passent sans rien demander.
- À la suivante, l'application demande un **compte** : e-mail vérifié par un code à 6 chiffres, nom, entreprise ou « à titre personnel ». Accord pour recevoir les nouvelles de Sargo Digital : non coché par défaut.
- Le contrôle est fait **par l'application elle-même**, que l'installateur vienne de la landing ou de GitHub.
- Les vidéos, transcriptions et réglages **restent sur l'ordinateur**. Seules les informations du compte sont envoyées, avec la langue, la version, le système et un identifiant d'installation tiré au hasard.
- Les vidéos déjà présentes restent consultables sans compte : seuls un **nouvel enregistrement** et un **nouvel import** sont bloqués. Les captures d'écran ne sont pas concernées.

**Service :** il est dans le site de Sargo Digital (dépôt `sargodigital`, `src/lib/clip/README.md` : contrat, limites d'envoi, mise en service).
- `POST /api/clip/inscription` envoie le code ; `POST /api/clip/verification` renvoie une **preuve signée** (Ed25519).
- L'application garde la preuve dans son profil (`compte.json`) et la contrôle hors connexion à chaque lancement, avec la clé publique reçue à la construction. Une fois le compte activé, tout fonctionne hors connexion comme avant.
- La demande en cours (e-mail, nom, profil…) est aussi gardée dans `compte.json`, pour que « Renvoyer le code » reste disponible après une relance de l'application.

**Dans le code :**
- `apps/desktop/src/shared/compte.ts` : seuil (`VIDEOS_SANS_COMPTE = 2`), contrôle de la saisie, codes d'erreur.
- `apps/desktop/src/main/compte.ts` : compteur, appels au service, preuve. Le compteur ne baisse pas quand on supprime une vidéo ; à la première ouverture après la mise à jour, il part du nombre de vidéos de la bibliothèque (archives et corbeille comprises) — pas de remise à zéro.
- Écran `/activation` (`screens/activation/`), sans maquette : il reprend le style des dialogues. Textes dans l'espace `compte` des 40 catalogues.
- Réglages › Confidentialité : la mention « Aucun compte » est remplacée par `compte.confidentialiteReglages` quand le compte est demandé.

**Mise en service :** le contrôle n'existe que si la construction reçoit `MAIN_VITE_COMPTES_URL` (`https://www.sargo.app`) et `MAIN_VITE_COMPTES_CLE` (clé publique, SPKI DER en base64). `release.yml` les lit dans les variables du dépôt `COMPTES_URL` et `COMPTES_CLE`. **Tant qu'elles sont vides, la version publiée ne demande aucun compte.** Avant de les définir :
1. le service est en ligne et essayé avec une vraie adresse ;
2. le README, la landing et la politique de confidentialité disent qu'un compte est demandé après deux vidéos ;
3. la clé publique est celle de la clé privée du site ; elle ne change plus ensuite, sinon les comptes déjà activés seraient redemandés.

**Limites connues :**
- Le code est ouvert : une version recompilée sans les deux variables ne demande pas de compte. Le contrôle vaut pour les installateurs officiels.
- Effacer `compte.json` remet le compteur au nombre de vidéos de la bibliothèque : qui vide aussi sa bibliothèque retrouve deux vidéos.
- La preuve est liée à l'installation : un nouvel ordinateur redemande le code, avec la même adresse.
- Traductions rédigées par Claude, sans relecture par des locuteurs natifs.

**Pas encore fait :** message de bienvenue, désinscription et suppression d'un compte, affichage du compte dans les Réglages, personnalisation payante de la marque (50 €, à définir).

**Questions ouvertes concernées :** Q3 (comptes) et Q10 (modèle économique) sont mises à jour.

## 9 décembre 2026 — Landing : compte après deux vidéos

**Demande :** adapter la landing de la PR « Landing : nouvelle structure… » au fonctionnement avec compte (décision du 7 déc. 2026 sur `compte-activation`) : deux vidéos sans rien remplir, puis un compte en une minute. Phrase principale validée par Hugo : « Vos vidéos restent sur votre ordinateur. Deux vidéos sans rien remplir, puis un compte en une minute. »

**Réalisé (`web/landing`, branche dérivée de `landing-structure`) :**
- Remplacement des mentions « sans compte » (méta, bandeau, pastille, carte confidentialité, textes de téléchargement) par ce fonctionnement.
- Sections ajoutées : « Comment ça marche » (trois étapes), « Qui sommes-nous » (texte validé : « Sargo Clip est créé par Sargo Digital, qui aide les petites et moyennes entreprises à gagner du temps grâce à des outils et des assistants intelligents. »), « Questions et réponses ».
- Boutons d’appel à l’action : « Télécharger » (sans le mot « gratuit » ni équivalent dans les traductions).
- Formulaire avant téléchargement : reste éteint (téléchargement direct tant que `VITE_LEAD_ENDPOINT` est vide).
- Pages légales : inchangées (textes « à compléter » conservés).
- Traductions des nouveaux textes dans les 39 autres langues, sans relecture par des locuteurs natifs.
