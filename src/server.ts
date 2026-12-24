import app from './app';
import config from './config/config';
import prisma from './prisma/client';

const PORT = Number(config.port);

// Nouvelle fonction pour vérifier la disponibilité de PostgreSQL
const waitForPostgres = async (maxAttempts = 10, delay = 5000) => {
  console.log("🔍 Vérification de la disponibilité de PostgreSQL...");

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await prisma.$connect();
      console.log("✅ Connexion à PostgreSQL établie.");
      return true;
    } catch (error: any) {
      console.log(`❌ Tentative ${attempt}/${maxAttempts} échouée. PostgreSQL n'est pas encore prêt...`);

      // Log détaillé uniquement pour les erreurs autres que "database does not exist"
      if (!error.message.includes('does not exist')) {
        console.error("Détails de l'erreur:", {
          message: error.message,
          code: error.code,
          meta: error.meta,
        });
      }

      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw new Error("Échec de connexion à PostgreSQL après plusieurs tentatives");
};

const startServer = async () => {
  try {
    console.log("📡 Tentative de connexion à la base de données...");

    // Attendre que PostgreSQL soit prêt
    await waitForPostgres();

    // Lancer le serveur Express
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Serveur lancé sur le port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Erreur lors du démarrage du serveur :", error);
    process.exit(1);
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