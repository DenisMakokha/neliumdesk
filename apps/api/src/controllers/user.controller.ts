import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { hashSync } from 'bcryptjs';

const prisma = new PrismaClient();

export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;
    
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      res.status(400).json({ error: 'User already exists' });
      return;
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
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        team: {
          select: {
            name: true
          }
        },
        createdAt: true
      }
    });

    res.status(201).json(user);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create user' });
  }
};

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        team: {
          select: {
            name: true
          }
        },
        createdAt: true
      }
    });
    
    res.status(200).json(users);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        team: {
          select: {
            name: true
          }
        },
        createdAt: true
      }
    });
    
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    
    res.status(200).json(user);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
};

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, role, teamId } = req.body;
    
    const updatedUser = await prisma.user.update({
      where: { id },
      data: {
        name,
        role,
        teamId
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        team: {
          select: {
            name: true
          }
        },
        createdAt: true
      }
    });
    
    res.status(200).json(updatedUser);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to update user' });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    await prisma.user.delete({
      where: { id }
    });
    
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
};