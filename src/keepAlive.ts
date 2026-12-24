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
    const result = await prisma.$executeRaw`SELECT 1`;
    console.log('✅ Keep-alive successful. Result: ', result);
    process.exit(0);
  } catch (error) {
    console.error('❌ Keep-alive failed: ', error);
    process.exit(1);
  }
};