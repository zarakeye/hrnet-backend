import prisma from './client';

async function testConnection() {
  try {
    const users = await prisma.user.findMany();
    console.log("👤 Utilisateurs trouvés :", users);
  } catch (err) {
    console.error("❌ Erreur lors de la requête Prisma :", err);
  }
}

testConnection();