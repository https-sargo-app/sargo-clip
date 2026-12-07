# Cahier des charges — Sargo Clip

Version 1 · 2 décembre 2026 · Sargo Digital

## 1. Le produit

Sargo Clip remplace une réunion par une courte vidéo. L'utilisateur :

1. enregistre son écran et/ou sa caméra depuis l'application de bureau (Windows 10/11, macOS) ;
2. obtient immédiatement un lien (la vidéo se traite pendant que le lien fonctionne déjà) ;
3. retrouve une transcription, des sous-titres, un résumé et des chapitres générés automatiquement ;
4. peut couper, assembler, corriger les sous-titres, ajouter un bouton d'action ;
5. partage la vidéo à un collègue ou à un client, qui commente et réagit ; l'auteur voit qui a regardé.

Distribution : gratuite, téléchargement contre coordonnées sur la landing page.

## 2. Inventaire des écrans

Chemins relatifs à `design/`. « Route » = nom proposé pour le routeur du renderer.

### Application (maquette d'origine, `design/app/`)

| # | Fichier | Route | Contenu clé |
|---|---------|-------|-------------|
| 1 | `Main.dc.html` | `/bibliotheque` | Barre latérale (espace de travail, navigation, espaces, abonnements), recherche, onglets Vidéos / Captures, dossiers, grille de vidéos (miniature, CC, durée, auteur, partage, vues/commentaires/réactions), traitement en cours avec progression, menu « … » (renommer, déplacer, dupliquer, copier le lien, voir comme le client, archiver, supprimer), sélection multiple + barre d'actions groupées, popover « Partager dans un espace ». |
| 2 | `Enregistreur.dc.html` | `/enregistreur` | Choix de la source (écran, onglet, caméra seule), caméra/micro, compte à rebours (pause, passer), barre de contrôle (stop, pause, recommencer, annuler), bulle caméra redimensionnable, dessin à l'écran, flou de zone, rognage de fin, écran « Vidéo prête ». |
| 3 | `Video.dc.html` | `/video/:id` | Lecteur (chapitres sur la frise, marqueurs de commentaires, CC, vitesse, plein écran), réactions, « Commenter à mm:ss », résumé et chapitres générés, tags ; panneau à onglets Modifier (assistant IA : procédure, e-mail, tâche ; mots parasites ; silences ; liens vers sous-titres, montage, édition par transcription, bouton d'action) · Activité (commentaires) · Transcription · Vues · Réglages ; fenêtre de partage. |
| 4 | `SousTitres.dc.html` | `/video/:id/sous-titres` | Liste des lignes horodatées éditables (longueur max, scinder, supprimer, ajouter), recherche/remplacement, langue, onglet Style (préréglages, position, taille), export `.srt`, sauvegarde automatique. |
| 5 | `Montage.dc.html` | `/video/:id/montage` | Frise multi-clips (zoom), couper/scinder/ajouter un clip, édition par la transcription, mots parasites, silences, annuler/rétablir. |
| 6 | `ClientView.dc.html` | web : `/v/:slug` | Page publique : lecteur, message de l'auteur, chapitres, langue des sous-titres, réactions, état « vidéo protégée » (mot de passe). |
| 7 | `Accueil.dc.html` | `/accueil` | Premier lancement : checklist d'onboarding (première vidéo, inviter l'équipe…), raccourcis. |
| 8 | `Notifications.dc.html` | `/notifications` | Fil d'activité (vues, commentaires, réactions, mentions), filtres, réglages des notifications. |
| 9 | `Reglages.dc.html` | `/reglages` | Espace (nom, logo, invitations), membres et rôles, enregistrement, raccourcis clavier, sous-titres, bouton d'action, couleur du lecteur, mention Sargo Clip, hébergement/région, conservation, export ou suppression, stockage utilisé. |

### Écrans complémentaires (`design/ecrans-complementaires/`)

| # | Fichier | Route | Contenu clé |
|---|---------|-------|-------------|
| 10 | `Main.dc.html` | fenêtre ⌘K / Ctrl+K | Recherche globale : filtres Tout/Vidéos/Personnes/Dossiers, recherche dans les transcriptions avec extrait surligné et horodatage, état vide, raccourcis clavier. |
| 11 | `Dossier.dc.html` | `/espaces/:id` | Fil d'Ariane, espace fermé/ouvert, membres, sous-dossiers, vidéos en grille ou en liste, import par glisser-déposer. |
| 12 | `Historique.dc.html` | `/historique`, `/plus-tard` | Historique groupé par jour avec progression et « Reprendre », liste « À regarder plus tard », retirer, effacer, états vides. |
| 13 | `Capture.dc.html` | `/capture/:id` | Éditeur de capture d'écran : flèche, cadre, texte, numéro, flou, surligneur, 4 couleurs, liste des annotations, copier/télécharger/lien, « Commenter en vidéo ». |
| 14 | `Connexion.dc.html` | `/connexion` | Connexion / création de compte, Google, Microsoft, SSO, erreurs, afficher le mot de passe. |
| 15 | `Archives.dc.html` | `/archives`, `/corbeille` | Archives (lien désactivé, jamais effacées) et corbeille (30 jours), restaurer, supprimer, actions groupées, annulation. |
| 16 | `Profil.dc.html` | `/membres/:id` | Profil d'un collègue : abonnement + notification, vidéos partagées, espaces. |
| 17 | `Espaces.dc.html` | `/espaces` | Parcourir, filtrer, rejoindre/quitter/demander l'accès, créer un espace (ouvert/fermé). |
| 18 | `Lanceur.dc.html` | fenêtre de la barre des menus / zone de notification | Mode (écran + caméra / écran / caméra), zone, caméra, micro avec vumètre, réduction du bruit, démarrer (⌥⇧R), compte à rebours 3-2-1, barre d'enregistrement, capture (⌥⇧S), dernières vidéos. |

**Enregistreur, versions 1.1 et 1.2 (lots 1 à 10 et Studio, décembre 2026 ; détail dans `docs/DECISIONS.md`).** L'écran 18 est devenu une **barre de lancement flottante**, en icônes seules (infobulle au survol et au focus) :
- **Studio** : dès l'ouverture, un fond de couleur ou une image fournie (dégradé Braise par défaut) couvre le bureau et ses icônes, sous les fenêtres, et la bulle caméra filme en direct, sans enregistrer. Le fond est filmé en mode Écran.
- **Modes** : Écran, Fenêtre (choisie en la survolant, l'écran restant visible : fenêtre teintée et entourée, bouton « Choisir » ; une fois choisie, contour et nom autour d'elle jusqu'à l'enregistrement ; par vignette sous Linux), Zone (tracée à la souris) ou Caméra seule (grand aperçu centré, plein écran au choix). La caméra et le micro s'activent à part, avec un vumètre et la réduction du bruit. Raccourcis ⌥⇧1–4 (Mac) ou Ctrl+⇧+1–4.
- **Bulle caméra** incrustée dans la vidéo par un compositeur :
  - taille de 96 à 480 px ;
  - formes : rond, carré, paysage, portrait ;
  - filtres de couleur ;
  - fond flou, de couleur ou en image, derrière la personne détourée (MediaPipe, hors connexion) ;
  - miroir ;
  - caméra modifiable pendant l'enregistrement.
- **Menu « … »** :
  - **notes de l'orateur** : fenêtre protégée de la capture, titres « # », défilement automatique ;
  - **fond 16:9** derrière une fenêtre ou une zone : cinq images fournies, dégradés, couleurs, image personnelle, marge et coins arrondis ;
  - **réglages d'enregistrement** : compte à rebours, qualité vidéo, son de l'ordinateur, clics surlignés, icônes du bureau masquées.
- **Fonctions selon le système** :
  - **son de l'ordinateur** mélangé au micro (Windows ; macOS 13 et plus) ;
  - **clics surlignés** dans la vidéo (modes Écran et Zone ; macOS demande l'autorisation « Surveillance de l'entrée ») ;
  - **icônes du bureau masquées** pendant l'enregistrement (Windows, macOS), puis rétablies, même après un plantage.
- **Pendant l'enregistrement** (lot 6, maquette de l'écran 2) :
  - **dessiner à l'écran** (modes Écran et Zone) : stylo, flèche, gomme, trois couleurs, ⌘/Ctrl+Z ; les tracés sont dans la vidéo ;
  - **zones floutées** (modes Écran et Zone), choisies depuis « … › Flou » ;
  - **rogner la fin** : retirer les dernières secondes (aperçu de l'image et forme d'onde), récupérables avec « Rétablir » jusqu'à l'arrêt.
- **Zoom sur les clics** (lot 7, réglage désactivé par défaut) : les clics des modes Écran et Zone sont notés ; au montage (écran 5), une piste « Zooms » est proposée, modifiable (durée, niveau ×1,25 à ×2, centre), puis rendue par ffmpeg.
- **Chapitres, tags et repères** (lot 8) :
  - « Ajouter un repère » (barre, ⌥⇧M ou Ctrl+Maj+M) pendant l'enregistrement : chaque repère devient un chapitre ;
  - page vidéo : chapitres modifiables et copiables, frise du lecteur découpée ;
  - tags filtrant la bibliothèque ;
  - recherche ⌘K dans les tags et les titres de chapitres.
- **Qualité du son** (lot 10) :
  - barre de contrôle : vu-mètre du micro et alerte « Micro muet ? » après 8 s de silence numérique (micro coupé, débranché ou mauvais micro) ;
  - « Réduire le bruit de fond » renforcé après l'enregistrement (FFmpeg : coupe des basses et débruitage), pour le micro seul ;
  - volume harmonisé (−16 LUFS) des vidéos et du son partagés.
- **Formats de partage** (lot 9), dans « Partager la vidéo » :
  - Vidéo (originale ou optimisée 720p), Verticale 9:16, Carrée, GIF, Audio ;
  - 9:16 et carrée : cadrage Centre, Gauche, Droite ou Image entière (sur un fond flou) ;
  - sous-titres incrustés, avec le style de l'écran 4, pour les formats vidéo ;
  - GIF de 10 s à partir de la position de lecture ; audio seul en M4A.

### Landing page (`web/landing`, maquette d'origine `design/landing/Landing.dc.html`)

Structure en ligne depuis le 7 déc. 2026 (voir `DECISIONS.md`, « Landing page : ordre des sections inspiré de Loom ») : barre de navigation de 80 px (Fonctionnalités, Pour qui ?, Confidentialité, Code source, « Télécharger gratuitement »), hero centré « Dites-le en vidéo » avec deux boutons (« Télécharger gratuitement », « Voir le code source ») et grand visuel (présentation annotée, barre d'outils, bulle caméra, téléphone), bandeau d'engagements (open source, local, sans compte…), « Simple et rapide » (écrans de l'app et onglets Enregistrement rapide / Sous-titres automatiques / Tout se retrouve), « Bien plus qu'un enregistreur d'écran » en trois rangées alternées (montage, partage, recherche dans les sous-titres), carte noire « Vos vidéos restent chez vous », quatre cas d'usage en cartes, liste « Tout pour enregistrer et partager » sur deux colonnes, section téléchargement (choix Windows/Mac, puis lien direct ou formulaire : prénom, nom, e-mail pro, entreprise, téléphone facultatif, consentement), pied de page rouge en colonnes. Mention obligatoire : **« Développé par Sargo Digital »**.

## 3. Fonctions transverses

- **Raccourcis globaux** : démarrer/arrêter l'enregistrement (⌥⇧R / Ctrl+Shift+R), capture (⌥⇧S / Ctrl+Shift+S), repère pendant l'enregistrement (⌥⇧M / Ctrl+Shift+M), recherche (⌘K / Ctrl+K) — configurables (écran 9).
- **Traitement** : envoi par morceaux pendant l'enregistrement ; le lien est utilisable avant la fin du traitement (barre de progression écran 1).
- **IA** : transcription → sous-titres, titre, résumé, chapitres, mots parasites, silences, rédaction (procédure, e-mail, tâche). Fournisseur à choisir (voir questions ouvertes).
- **Partage** : lien public / espace / personnes ; mot de passe ; page client (écran 6) ; bouton d'action.
- **Statistiques** : vues, durée regardée, qui a regardé (comptes connectés), notifications.
- **Rôles** : propriétaire, administrateur, membre ; espaces ouverts ou fermés.
- **Conservation** : archives sans limite, corbeille 30 jours, export / suppression des données (RGPD).

## 4. Modèle de données (proposition)

`Workspace` (nom, logo, réglages) · `User` · `Membership` (rôle) · `Space` (ouvert/fermé) · `Folder` · `Video` (statut : enregistrement / traitement / prête / archivée / corbeille, durée, fichiers, langue) · `Transcript` + `CaptionLine` · `Chapter` · `Comment` (horodatage, réponse) · `Reaction` · `View` (spectateur, durée vue) · `ShareLink` (visibilité, mot de passe, expiration) · `Screenshot` + `Annotation` · `Notification` · `Lead` (landing : coordonnées, système, consentement, date).

## 5. Exigences non fonctionnelles

- Démarrage de l'enregistrement en moins de 2 s après le clic ; aucune perte d'image si le réseau coupe (tampon local).
- Installateurs signés (Windows : certificat de signature de code ; macOS : Developer ID + notarisation) et mises à jour automatiques.
- Autorisations macOS : enregistrement de l'écran, caméra, micro (écrans d'explication avant la demande système).
- Interface en français ; prévoir l'internationalisation des textes.
- RGPD : consentement explicite sur la landing, hébergement des données à préciser, export et suppression.
