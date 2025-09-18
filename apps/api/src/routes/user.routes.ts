import { Router } from 'express';
import { 
  createUser,
  getAllUsers, 
  getUserById, 
  updateUser, 
  deleteUser 
} from '../controllers/user.controller';
import { authenticateToken } from '../middleware/auth';
import { roleAuth } from '../middleware/roleAuth';

export const userRoutes = Router();

// Public routes
userRoutes.get('/', getAllUsers);
userRoutes.get('/:id', getUserById);

// Protected routes (require authentication and admin role)
userRoutes.post('/', authenticateToken, roleAuth(['ADMIN']), createUser);
userRoutes.put('/:id', authenticateToken, roleAuth(['ADMIN']), updateUser);
userRoutes.delete('/:id', authenticateToken, roleAuth(['ADMIN']), deleteUser);