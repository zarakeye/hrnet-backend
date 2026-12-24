// Fichier: src/prisma/client.ts
import { PrismaClient } from '@prisma/client';
import config from '../config/config';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: config.databaseUrl,
    },
  },
  log: [
    { level: 'warn', emit: 'event' },
    { level: 'error', emit: 'event' },
    { level: 'query', emit: 'event' },
  ],
});

// Log des erreurs Prisma
prisma.$on('error', (e: any) => {
  console.error('🔥 Erreur Prisma:', e.message);
});

prisma.$on('warn', (e: any) => {
  console.warn('⚠️  Avertissement Prisma:', e.message);
});

export default prisma;
