import { Request, Response } from 'express';
import { loginUser, registerUser } from '../services/auth.service';
import { validateAuthCredentials } from '../utils/validation';

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    const validationError = validateAuthCredentials({ email, password });
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }
    
    // Authenticate user
    const authResult = await loginUser(email, password);
    
    res.status(200).json({
      message: 'Login successful',
      user: {
        id: authResult.user.id,
        email: authResult.user.email,
        name: authResult.user.name,
        role: authResult.user.role
      },
      token: authResult.token
    });
  } catch (error: any) {
    res.status(401).json({ error: error.message || 'Authentication failed' });
  }
};

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, name, role } = req.body;
    
    // Validate input
    const validationError = validateAuthCredentials({ email, password });
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }
    
    // Enforce role restriction: only REQUESTER role allowed for self-registration
    if (role && role !== 'REQUESTER') {
      res.status(403).json({ 
        error: 'Self-registration is only allowed for client/requester accounts. Contact an administrator to create agent or admin accounts.' 
      });
      return;
    }
    
    // Register user with REQUESTER role (default for self-registration)
    const authResult = await registerUser({ email, password, name, role: 'REQUESTER' });
    
    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: authResult.user.id,
        email: authResult.user.email,
        name: authResult.user.name,
        role: authResult.user.role
      },
      token: authResult.token
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Registration failed' });
  }
};