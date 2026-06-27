require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

(async () => {
  try {
    console.log('DATABASE_URL:', process.env.DATABASE_URL);
    const count = await prisma.user.count();
    console.log('User count:', count);
    const user = await prisma.user.findFirst();
    console.log('First user:', user ? { id: user.id, email: user.email } : null);
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await prisma.$disconnect();
  }
})();