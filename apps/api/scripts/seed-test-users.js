const { PrismaClient } = require('@prisma/client');
const { hashSync } = require('bcryptjs');

const prisma = new PrismaClient();

async function seedTestUsers() {
  try {
    console.log('🌱 Seeding test users...');

    // Create test users with different roles
    const testUsers = [
      {
        name: 'Admin User',
        email: 'admin@neliumdesk.com',
        password: 'admin123',
        role: 'ADMIN'
      },
      {
        name: 'Support Agent',
        email: 'agent@neliumdesk.com',
        password: 'agent123',
        role: 'AGENT'
      },
      {
        name: 'John Client',
        email: 'client@neliumdesk.com',
        password: 'client123',
        role: 'REQUESTER'
      },
      {
        name: 'Jane Customer',
        email: 'customer@neliumdesk.com',
        password: 'customer123',
        role: 'REQUESTER'
      }
    ];

    for (const userData of testUsers) {
      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: userData.email }
      });

      if (existingUser) {
        console.log(`⚠️  User ${userData.email} already exists, skipping...`);
        continue;
      }

      // Hash password
      const hashedPassword = hashSync(userData.password, 10);

      // Create user
      const user = await prisma.user.create({
        data: {
          name: userData.name,
          email: userData.email,
          password_hash: hashedPassword,
          role: userData.role
        }
      });

      console.log(`✅ Created ${userData.role}: ${userData.email}`);
    }

    console.log('🎉 Test users seeded successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('┌─────────────────────────────────────────────────────────┐');
    console.log('│                    TEST CREDENTIALS                     │');
    console.log('├─────────────────────────────────────────────────────────┤');
    console.log('│ ADMIN (Executive Dashboard):                            │');
    console.log('│   Email: admin@neliumdesk.com                           │');
    console.log('│   Password: admin123                                    │');
    console.log('├─────────────────────────────────────────────────────────┤');
    console.log('│ AGENT (Agent Dashboard):                                │');
    console.log('│   Email: agent@neliumdesk.com                           │');
    console.log('│   Password: agent123                                    │');
    console.log('├─────────────────────────────────────────────────────────┤');
    console.log('│ CLIENT/REQUESTER (Client Dashboard):                    │');
    console.log('│   Email: client@neliumdesk.com                          │');
    console.log('│   Password: client123                                   │');
    console.log('│                                                         │');
    console.log('│   Email: customer@neliumdesk.com                        │');
    console.log('│   Password: customer123                                 │');
    console.log('└─────────────────────────────────────────────────────────┘');

  } catch (error) {
    console.error('❌ Error seeding test users:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedTestUsers();
