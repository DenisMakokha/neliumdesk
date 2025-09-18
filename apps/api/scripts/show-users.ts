import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function showUsers() {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true
      }
    });
    
    console.log('Test Users:');
    console.log('============');
    users.forEach(user => {
      console.log(`Name: ${user.name}`);
      console.log(`Email: ${user.email}`);
      console.log(`Role: ${user.role}`);
      console.log(`Password: password`);
      console.log('------------');
    });
    
    console.log('\nUse these credentials to test the application:');
    console.log('- Admin: admin@neliumdesk.local / password');
    console.log('- Agent: agent@neliumdesk.local / password');
    console.log('- Requester: requester@neliumdesk.local / password');
  } catch (error) {
    console.error('Error fetching users:', error);
  } finally {
    await prisma.$disconnect();
  }
}

showUsers();