# Auto-hébergement

Sargo Clip s'héberge sur vos serveurs : une API Node (Fastify), PostgreSQL et un stockage objet compatible S3. Les vidéos ne transitent par aucun service tiers.

## Démarrer

```bash
cd deploy
cp .env.example .env            # renseigner les secrets
cp s3.json.example s3.json      # mêmes identifiants que S3_ACCESS_KEY / S3_SECRET_KEY
docker compose up -d
```

L'API écoute sur `127.0.0.1:3000`. Placez devant un proxy HTTPS (Caddy, Traefik, Nginx…) et indiquez son adresse dans `PUBLIC_URL`, puis dans l'application de bureau (variable `SARGO_API_URL` au moment de la construction).

Les migrations de la base s'appliquent au démarrage de l'API. La corbeille est vidée automatiquement au bout de 30 jours.

## Stockage

Le fichier `docker-compose.yml` utilise SeaweedFS (licence Apache 2.0). Tout stockage compatible S3 convient (MinIO, Garage, Ceph…) : renseignez `S3_ENDPOINT` et retirez le service `s3`. MinIO ne publie plus d'images prêtes à l'emploi depuis 2025 ; il faut alors la construire soi-même.

SeaweedFS est lancé avec `-volume.max=0` (nombre de volumes calculé selon l'espace disque) et des volumes de 1 Go.

## Sauvegardes

- Base : `docker compose exec postgres pg_dump -U sargo sargo > sauvegarde.sql`
- Vidéos : volume `s3` (ou outils de réplication du stockage choisi).
