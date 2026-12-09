# Questions ouvertes — à trancher par Sargo Digital

Claude Code doit demander la décision avant d'implémenter ces points.

## Technique
1. ~~**Transcription et IA**~~ — *Décidé le 2 déc. 2026 : Whisper exécuté sur l'ordinateur, modèle téléchargé une fois ; résumé, chapitres et assistant IA reportés (voir `docs/DECISIONS.md`).*
2. ~~**Hébergement**~~ — *Décidé le 2 déc. 2026 : sans objet, application 100 % locale (voir `docs/DECISIONS.md`).*
3. ~~**Comptes**~~ — *Décidé le 7 déc. 2026 (précisions Hugo du 9 déc.) : compte demandé après deux vidéos (enregistrements et imports), vérifié par un code reçu par e-mail ; pas de remise à zéro pour les utilisateurs déjà équipés ; les textes d'activation n'emploient pas « gratuit » ; les vidéos restent sur l'ordinateur (voir `docs/DECISIONS.md`). Remplace « pas de comptes » du 2 déc. 2026.*
4. **Code de signature** : certificats Windows et compte développeur Apple à fournir. En attendant, l'installateur Windows n'est pas signé (avertissement SmartScreen) et l'application macOS reçoit une signature ad hoc, sans certificat (avertissement Gatekeeper, à contourner dans Réglages Système › Confidentialité et sécurité › « Ouvrir quand même ») ; **pas de mise à jour automatique sous macOS** (elle exige une application signée par un développeur). Sans aucune signature, comme en 1.0.0, macOS déclare l'application « endommagée ». Les secrets GitHub à créer sont listés en tête de `.github/workflows/release.yml`.

## Landing page
5. ~~Liens réels des installateurs~~ — *Décidé le 3 déc. 2026 : GitHub Releases du dépôt (voir `docs/DECISIONS.md`).*
6. **Outil où envoyer les contacts du formulaire** (CRM / e-mailing) — *en attendant, téléchargement direct sans formulaire (3 déc. 2026). Une fois l'outil choisi, définir la variable du dépôt `LEAD_ENDPOINT` : le formulaire revient (voir `web/landing/README.md`).*
7. **Textes à fournir** : politique de confidentialité, mentions légales (éditeur, SIREN, adresse, hébergeur de la landing), e-mail de contact, durée de conservation des données du formulaire. Les pages existent avec des champs « [à compléter] » ; la landing est en ligne **sans** elles (décision du 3 déc. 2026) jusqu'à ce que ces textes soient fournis. Hébergeur : GitHub Inc. (GitHub Pages). Versions minimales : macOS 12 et Windows 10 (64 bits), imposées par Electron 45.
8. ~~Section comparative nommant des concurrents~~ — *Décidé le 3 déc. 2026 : neutralisée, aucun concurrent nommé ni logo tiers.*

## Contenu
9. Toutes les données des maquettes sont fictives (Hugo Patti, Léa Martin, ANFISSA Formations, Atelier Morel, montants, nombres de vues…) : ne pas les reprendre en production.
10. **Modèle économique** — *gratuit et open source (Apache 2.0), décidé le 2 déc. 2026. Envisagé le 7 déc. 2026, à définir avant de l'implémenter : personnalisation payante de la marque (50 €) — paiement unique ou annuel, ce que l'acheteur peut changer (filigrane, carton de fin, nom), forme de la licence.*
