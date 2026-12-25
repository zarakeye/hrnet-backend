# HRnet — API

API REST de **HRnet**, l'application interne de gestion des employés de la société fictive Wealth
Health : créer, lister, modifier et supprimer des fiches d'employés.

Pendant ma formation de développeur front-end, le projet HRnet portait uniquement sur le front :
migrer une application jQuery vers React. Le front fonctionnait alors avec des données locales.
J'ai ensuite écrit cette API moi-même, pour en faire une application complète, avec une vraie
base de données, et pour m'exercer au back-end.

- **Front** : [zarakeye/hrnet](https://github.com/zarakeye/hrnet) (React, TypeScript, Vite)
- **API** : ce dépôt

## Stack

| Rôle | Outil |
|---|---|
| Serveur HTTP | Node.js 20, Express 5, TypeScript (strict) |
| Base de données | PostgreSQL, via Prisma 6 (client typé, migrations versionnées) |
| Validation | Zod : corps des requêtes et variables d'environnement |
| Authentification | JWT (`Authorization: Bearer …`) |
| Sécurité | helmet, CORS par liste d'origines, limite de débit sur la connexion |
| Journaux | morgan (requêtes) |
| Déploiement | Docker multi-étapes, derrière un reverse proxy Caddy, sur un serveur Hetzner |

## Architecture

Le code est découpé en couches. Chaque couche n'appelle que la suivante.

```
src/
├── server.ts          démarrage : attend PostgreSQL, puis ouvre le port
├── app.ts             assemblage d'Express : middlewares, routes, gestion des erreurs
├── config/config.ts   variables d'environnement lues et validées une seule fois
├── routes/            URL → contrôleur (et middlewares propres à la route)
├── controllers/       lecture et validation de la requête, forme de la réponse
├── services/          logique métier
├── schemas/           schémas Zod des corps de requête
├── middlewares/       authentification, erreurs, journal des requêtes
└── prisma/client.ts   client Prisma unique
prisma/
├── schema.prisma      modèle de données
└── migrations/        historique SQL des changements de la base
```

## Points d'accès

| Méthode | URL | Rôle |
|---|---|---|
| `GET` | `/api/health` | Santé : répond `active` seulement si la base répond |
| `POST` | `/api/auth/login` | Échange le mot de passe de l'application contre un jeton (limité à 10 essais par quart d'heure) |
| `GET` | `/api/auth/verify` | Vérifie un jeton |
| `GET` | `/api/employees` | Liste des employés (jeton requis, comme toutes les routes `/api/employees`) |
| `GET` | `/api/employees/:id` | Un employé |
| `POST` | `/api/employees/new` | Création (corps validé par Zod) |
| `PATCH` | `/api/employees/:id` | Modification partielle |
| `DELETE` | `/api/employees/:id` | Suppression |
| `GET` | `/api/employees/meta/last-update` | Date de la dernière modification, pour que le front sache s'il doit recharger |

## Configuration

Toutes les variables sont décrites dans [`.env.example`](.env.example). Le serveur les valide au
démarrage (`src/config/config.ts`). Si une variable obligatoire manque ou est mal formée, il
refuse de démarrer et affiche le nom de la variable, jamais sa valeur. Une erreur de
configuration se voit ainsi tout de suite, et non au premier appel qui en a besoin. Le reste du
code lit l'objet `config`, jamais `process.env`.

## Lancer le projet en local

Prérequis : Node.js 20 et une base PostgreSQL.

```bash
npm ci
cp .env.example .env          # puis remplir les valeurs
npx prisma migrate deploy     # crée les tables
npm run dev                   # http://localhost:3000
```

Pour faire évoluer le schéma : modifier `prisma/schema.prisma`, puis lancer
`npm run migrate -- --name description_du_changement`. Le fichier SQL généré dans
`prisma/migrations/` se committe avec le code.

## Docker

```bash
docker build -t hrnet-backend .
docker run --env-file .env -p 3000:3000 hrnet-backend
```

L'image est construite en deux étapes : compilation dans la première, et seulement le
nécessaire à l'exécution dans la seconde. Elle tourne avec un utilisateur sans droits root. Au
démarrage, `start.sh` applique les migrations en attente (`prisma migrate deploy`) avant de
lancer l'API. Si une migration échoue, le conteneur s'arrête au lieu de servir une base
incohérente.

## Choix techniques

- **Des migrations versionnées plutôt que `db push`.** La base a d'abord été construite avec
  `prisma db push`, sans historique. Pour passer aux migrations sans perdre de données, j'ai
  créé une migration de départ (`0_init`) générée à partir du schéma, puis je l'ai marquée
  comme déjà appliquée sur la base existante (`prisma migrate resolve --applied`). La
  migration suivante supprime la table de l'ancien cache chiffré côté serveur, devenu inutile :
  le front chiffre désormais son cache lui-même, avec un mot de passe gardé en mémoire.
- **Une configuration validée et centralisée** : voir plus haut.
- **Aucun secret dans les journaux.** Ni les en-têtes, ni les jetons ne sont écrits. Les
  erreurs 500 sont journalisées côté serveur, et le client ne reçoit qu'un message générique.
- **Les données protégées.** Toutes les routes `/api/employees` exigent un jeton. Sans jeton,
  l'API répond 401 ; avec un jeton expiré ou falsifié, 403. Le front se déconnecte alors et
  redemande le mot de passe.
- **La connexion protégée** : comparaison du mot de passe en temps constant
  (`crypto.timingSafeEqual`), et limite de débit par adresse IP. Derrière le proxy,
  `trust proxy` donne la vraie adresse du client.
- **Un seul gestionnaire d'erreurs**, placé en dernier : une `ApiError` garde son code HTTP,
  et toute autre erreur devient un 500.

## Limites connues

- **L'authentification repose sur un mot de passe unique partagé** (`APP_PASSWORD`). Le modèle
  `User` du schéma prépare des comptes individuels avec des rôles, mais ils ne sont pas encore
  utilisés.
- **Pas encore de tests automatisés.** Les prochains seront écrits avec Vitest et supertest,
  sur l'authentification et le CRUD des employés.
