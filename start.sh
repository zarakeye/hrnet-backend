#!/bin/sh
# Démarrage du conteneur : applique les migrations en attente, puis lance l'API.
# Si une migration échoue, le conteneur s'arrête au lieu de servir une base incohérente.
set -e

# Le CLI Prisma de l'image (version figée par package-lock.json), jamais téléchargé au démarrage.
./node_modules/.bin/prisma migrate deploy

exec node dist/server.js
