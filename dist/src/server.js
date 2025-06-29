"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = __importDefault(require("./config/config"));
const client_1 = __importDefault(require("./prisma/client"));
const PORT = config_1.default.port || 5378;
const startServer = async () => {
    try {
        console.log("📡 Tentative de connexion à la base de données...");
        await client_1.default.$connect();
        console.log("✅ Connexion à PostgreSQL établie.");
        app_1.default.listen(PORT, () => {
            console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
        });
    }
    catch (error) {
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
