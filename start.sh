#!/bin/sh

# Exécuter db-push pour s'assurer que la base de données est à jour
npx prisma db push --skip-generate

# Démarrer l'application
node dist/server.js