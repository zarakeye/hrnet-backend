########################################
# 1) Build stage : installer, compiler, générer et pruner
########################################
FROM node:20-alpine AS builder

WORKDIR /app

# Installer les dépendances système pour Prisma
RUN apk add --no-cache openssl python3 make g++

# Copier d’abord les définitions de dépendances
COPY package*.json ./
COPY prisma ./prisma/

# Installer toutes les dépendances (y compris les devDependencies)
RUN npm install --include=dev

# Copier le code source et compiler + générer le client Prisma
COPY . .
RUN npm run build \
 && npm run generate \
 && npm prune --omit=dev

########################################
# 2) Production stage : runtime minimal
########################################
FROM node:20-alpine

# Installer les binaires système nécessaires
RUN apk add --no-cache openssl dumb-init

# Créer un utilisateur non-root
RUN addgroup -S appgroup \
 && adduser -S appuser -G appgroup

WORKDIR /app

# Copier uniquement ce qui est utile en prod (avec bons owners)
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:appgroup /app/prisma ./prisma
COPY --from=builder --chown=appuser:appgroup /app/package*.json ./

# Copier le script de démarrage
COPY --chown=appuser:appgroup start.sh ./

RUN chmod +x start.sh

# Bascule en utilisateur non-root
USER appuser

# Exposer le port configuré dans votre .env (5000 par défaut)
EXPOSE 3000

# Utiliser dumb-init pour un PID 1 propre et lancer l'app
ENTRYPOINT ["dumb-init", "--"]
#CMD ["node", "dist/server.js"]
CMD ["./start.sh"]