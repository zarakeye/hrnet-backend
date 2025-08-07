## Etape de build
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# 1. Copy files of dependencies defintion
COPY package*.json ./
COPY prisma ./prisma/

# 2. Install dependencies
RUN npm ci

# 3. Copy source code
COPY . .

# 4. Compile TS
RUN npm run build

# 5. Generate prisma client
RUN npm run generate

# 6. Clean non-necessary files
# RUN rm -rf src node_modules/@types

## Final stage
FROM node:20-alpine

# Install system dependencies for Prisma
RUN apk add --no-cache openssl dumb-init

# Create a non-root user and group
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Set working directory
WORKDIR /app

# 1. Copy files of dependencies
COPY package*.json ./

# 2. Install ONLY production dependencies
RUN npm ci --omit=dev

# 3. Copy the builder artifacts
COPY --from=builder --chown=appuser:appgroup /app/package*.json ./
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:appgroup /app/prisma ./prisma

# 4. Security config
USER appuser

# 5. Expose port
EXPOSE 3000

# 6. Start the application
CMD ["dumb-init", "npm", "start"]
