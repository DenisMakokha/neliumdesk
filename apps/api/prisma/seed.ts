import { PrismaClient } from '@prisma/client';
import { hashSync } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create default teams
  const engineeringTeam = await prisma.team.upsert({
    where: { name: 'Engineering' },
    update: {},
    create: {
      name: 'Engineering',
      description: 'Software development team'
    }
  });

  const supportTeam = await prisma.team.upsert({
    where: { name: 'Support' },
    update: {},
    create: {
      name: 'Support',
      description: 'Customer support team'
    }
  });

  // Create default categories
  const bugCategory = await prisma.category.upsert({
    where: { name: 'Bug' },
    update: {},
    create: {
      name: 'Bug',
      color: '#dc2626'
    }
  });

  const featureCategory = await prisma.category.upsert({
    where: { name: 'Feature' },
    update: {},
    create: {
      name: 'Feature',
      color: '#2563eb'
    }
  });

  const questionCategory = await prisma.category.upsert({
    where: { name: 'Question' },
    update: {},
    create: {
      name: 'Question',
      color: '#ea580c'
    }
  });

  // Create default priorities
  const lowPriority = await prisma.priority.upsert({
    where: { name: 'Low' },
    update: {},
    create: {
      name: 'Low',
      level: 1,
      color: '#16a34a'
    }
  });

  const mediumPriority = await prisma.priority.upsert({
    where: { name: 'Medium' },
    update: {},
    create: {
      name: 'Medium',
      level: 2,
      color: '#eab308'
    }
  });

  const highPriority = await prisma.priority.upsert({
    where: { name: 'High' },
    update: {},
    create: {
      name: 'High',
      level: 3,
      color: '#f97316'
    }
  });

  const urgentPriority = await prisma.priority.upsert({
    where: { name: 'Urgent' },
    update: {},
    create: {
      name: 'Urgent',
      level: 4,
      color: '#dc2626'
    }
  });

  // Create admin user
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@neliumdesk.local' },
    update: {},
    create: {
      email: 'admin@neliumdesk.local',
      name: 'Admin User',
      password_hash: hashSync('password', 10),
      role: 'ADMIN',
      teamId: engineeringTeam.id
    }
  });

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });