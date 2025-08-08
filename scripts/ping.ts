import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  try {
    const result = await prisma.$queryRaw`SELECT 1`;
    console.log('✅ Ping successful. Result: ', result);
    process.exit(0);
  } catch (error) {
    console.error('❌ Ping failed: ', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();