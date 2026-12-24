// server/scripts/migrate.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const migrate = async () => {
  console.log('Starting database migration...');

  // Créer la table si elle n'existe pas
  await prisma.$executeRaw`
    CREATE TABLE IF NOT EXISTS encrypted_cache (
      id VARCHAR(255) PRIMARY KEY,
      key VARCHAR(255) UNIQUE NOT NULL,
      encrypted_data TEXT NOT NULL,
      iv VARCHAR(255) NOT NULL,
      auth_tag VARCHAR(255) NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      expires_at TIMESTAMP WITH TIME ZONE,
      CONSTRAINT encrypted_cache_key_unique UNIQUE (key)
    );
  `;

  // Créer l'index sur expires_at
  await prisma.$executeRaw`
    CREATE INDEX IF NOT EXISTS idx_encrypted_cache_expires_at 
    ON encrypted_cache (expires_at);
  `;

  console.log('Database migration completed');
};

migrate()
  .catch((e) => {
    console.error('Migration error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });