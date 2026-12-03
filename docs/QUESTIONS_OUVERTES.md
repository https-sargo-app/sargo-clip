# Questions ouvertes — à trancher par Sargo Digital

Claude Code doit demander la décision avant d'implémenter ces points.

## Technique
1. **Transcription et IA** : service externe (API) ou modèle local (ex. Whisper exécuté sur la machine) ? Coût, confidentialité, langues. *Application 100 % locale (2 déc. 2026) : modèle local ou clé d'API fournie par l'utilisateur.*
2. ~~**Hébergement**~~ — *Décidé le 2 déc. 2026 : sans objet, application 100 % locale (voir `docs/DECISIONS.md`).*
3. ~~**Comptes**~~ — *Décidé le 2 déc. 2026 : pas de comptes (application locale).*
4. **Code de signature** : certificats Windows et compte développeur Apple à fournir.

## Landing page
5. Liens réels des installateurs `.exe` et `.dmg`.
6. Outil où envoyer les leads du formulaire (CRM / e-mailing).
7. Textes à fournir : politique de confidentialité, mentions légales, e-mail de contact, version minimale de macOS.
8. Section « Arrêtez de payer Loom / Descript / Rev / Vimeo » : publicité comparative nommant des concurrents, encadrée en droit français ; plusieurs ont des offres gratuites. Faire valider la formulation par un juriste ou la neutraliser. Pas de logos tiers.

## Contenu
9. Toutes les données des maquettes sont fictives (Hugo Patti, Léa Martin, ANFISSA Formations, Atelier Morel, montants, nombres de vues…) : ne pas les reprendre en production.
10. ~~Modèle économique~~ — *Décidé le 2 déc. 2026 : gratuit et open source (Apache 2.0).*
