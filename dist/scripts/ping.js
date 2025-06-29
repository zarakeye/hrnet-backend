"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// scripts/ping.ts
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const ping = async () => {
    try {
        await prisma.$queryRaw `SELECT 1`;
        console.log('✅ Ping Neon DB successful.');
    }
    catch (error) {
        console.error('❌ Ping Neon DB failed:', error);
        process.exit(1);
    }
    finally {
        await prisma.$disconnect();
    }
};
ping();
