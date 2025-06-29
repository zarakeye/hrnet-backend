"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = __importDefault(require("./client"));
async function testConnection() {
    try {
        const users = await client_1.default.user.findMany();
        console.log("👤 Utilisateurs trouvés :", users);
    }
    catch (err) {
        console.error("❌ Erreur lors de la requête Prisma :", err);
    }
}
testConnection();
