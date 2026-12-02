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
