import app from './app';
import config from './config/config';
import prisma from './prisma/client';

const PORT = config.port || 5000;

const startServer = async () => {
  try {
    console.log("📡 Tentative de connexion à la base de données...");
    await prisma.$connect();
    console.log("✅ Connexion à PostgreSQL établie.");

    app.listen(PORT, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Erreur lors du démarrage du serveur :", error);
    process.exit(1); // quitte proprement l'app si échec
  }
};

// Gestion des erreurs globales
process.on('unhandledRejection', (reason) => {
  console.error('🚨 Rejet de promesse non géré :', reason);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.error('🔥 Exception non capturée :', err);
  process.exit(1);
});

startServer();