import { Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../services/auth.service';
import { registerValidator, loginValidator } from '../validators/auth.validator';

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const input = registerValidator.parse(req.body);
      const user = await authService.register(input);
      res.status(201).json({ user });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.flatten().fieldErrors });
      } else if (error.message === 'User already exists') {
        res.status(409).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  },

  async login(req: Request, res: Response) {
    try {
      const input = loginValidator.parse(req.body);
      const { user, token } = await authService.login(input);
      res.status(200).json({ user, token });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.flatten().fieldErrors });
      } else if (error.message === 'Invalid credentials') {
        res.status(401).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  },
};
