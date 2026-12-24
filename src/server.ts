import app from './app';
import config from './config/config';
import prisma from './prisma/client';
import net from 'net';

const PORT = Number(config.port);
console.log("🛜 PORT CONFIGURÉ:", PORT);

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
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);

      server.getConnections((err, count) => {
        if (err) console.error("Erreur de connexion:", err);
        else console.log(`🔌 Connexions actives: ${count}`);
      });

      const address = server.address();
      console.log("📡 SERVEUR ÉCOUTE SUR:", address);
    });
  } catch (error) {
    console.error("❌ Erreur lors du démarrage du serveur :", error);
    process.exit(1);
  }
};

// const startServer = async () => {
//   try {
//     console.log("📡 Tentative de connexion à la base de données...");
//     await prisma.$connect().catch((error: any) => {
//       console.error("❌ Erreur de connexion à la base de données :", {
//         message: error.message,
//         code: error.code,
//         meta: error.meta,
//       });
//       process.exit(1);
//     });
//     console.log("✅ Connexion à PostgreSQL établie.");

//     const server = app.listen(PORT, '0.0.0.0', () => {
//       console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);

//       // Vérification des ports ouverts
//       server.getConnections((err, count) => {
//         console.log(`🔌 Connexions actives: ${count}`);
//       });

//       // Liste des ports en écoute
//       net.createServer().listen(0, '0.0.0.0', () => {
//         const address = server.address();
//         console.log("📡 SERVEUR ÉCOUTE SUR:", address);
//       });
//     });
//   } catch (error) {
//     console.error("❌ Erreur lors du démarrage du serveur :", error);
//     process.exit(1); // quitte proprement l'app si échec
//   }
// };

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