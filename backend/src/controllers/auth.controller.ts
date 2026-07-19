import { Request, Response } from 'express';
import { z } from 'zod';
import { registerSchema, loginSchema } from '../validators/auth.validator';
import { authService } from '../services/auth.service';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const user = await authService.register(validatedData);
    res.status(201).json(user);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: error.flatten().fieldErrors });
      return;
    }
    res.status(400).json({ error: error.message || 'Registration failed' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const result = await authService.login(validatedData);
    res.status(200).json(result);
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: error.flatten().fieldErrors });
      return;
    }
    res.status(401).json({ error: error.message || 'Login failed' });
  }
};
