import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const KEEP_ALIVE_INTERVAL = 4 * 60 * 1000; // 4 minutes

export const startNeonKeepAlive = () => {
  // Fonction pour maintenir la connexion avec la base de données. Exécution immédiate au démarrage.
  pingNeon();

  // Planification de la tâche de ping toutes les 4 minutes
  setInterval(pingNeon, KEEP_ALIVE_INTERVAL);
};

const pingNeon = async () => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Neon keep-alive executed at ', new Date().toISOString());
  } catch (error) {
    console.error('❌ Neon keep-alive failed: ', error);
    process.exit(1);
  }
};