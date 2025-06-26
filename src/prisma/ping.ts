// scripts/ping.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const main = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Ping Neon DB successful.');
  } catch (error) {
    console.error('❌ Ping Neon DB failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
};

main();