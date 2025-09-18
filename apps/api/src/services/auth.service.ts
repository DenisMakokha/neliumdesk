import { PrismaClient } from '@prisma/client';
import { hashSync, compareSync } from 'bcryptjs';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

interface UserRegistration {
  email: string;
  password: string;
  name: string;
  role?: string;
}

interface AuthResult {
  user: any;
  token: string;
}

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResult> => {
  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Verify password
  const isValidPassword = compareSync(password, user.password_hash);
  if (!isValidPassword) {
    throw new Error('Invalid credentials');
  }

  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { user, token };
};

export const registerUser = async ({
  email,
  password,
  name,
  role = 'REQUESTER'
}: UserRegistration): Promise<AuthResult> => {
  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new Error('User already exists');
  }

  // Hash password
  const hashedPassword = hashSync(password, 10);

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      name,
      password_hash: hashedPassword,
      role: role as any
    }
  });

  // Generate JWT token
  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { user, token };
};