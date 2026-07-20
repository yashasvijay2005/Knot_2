import { Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../services/auth.service';
import { registerSchema, loginSchema } from '../validators/auth.validator';

export class AuthController {
  async registerUser(req: Request, res: Response) {
    try {
      const validatedData = registerSchema.parse(req.body);
      const result = await authService.register(validatedData);
      res.status(201).json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.flatten().fieldErrors });
      }
      if (error instanceof Error) {
        if (error.message === 'Email already registered') {
          return res.status(409).json({ error: error.message });
        }
        return res.status(500).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async loginUser(req: Request, res: Response) {
    try {
      const validatedData = loginSchema.parse(req.body);
      const result = await authService.login(validatedData);
      res.status(200).json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.flatten().fieldErrors });
      }
      if (error instanceof Error) {
        if (error.message === 'Invalid email or password') {
          return res.status(401).json({ error: error.message });
        }
        return res.status(500).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const authController = new AuthController();
