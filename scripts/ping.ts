import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

setInterval(async () => {
  try {
    const result = await prisma.$executeRaw`
      SELECT * FROM Employee
      ORDER BY RANDOM()
      LIMIT 1
    `;
    console.log('✅ Keep-alive successful. Result: ', result);
    process.exit(0);
  } catch (error) {
    console.error('❌ Keep-alive failed: ', error);
    process.exit(1);
  }
}, 4 * 60 * 1000);