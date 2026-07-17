import { Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../services/auth.service';
import { registerSchema, loginSchema } from '../validators/auth.validator';

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    try {
      const data = registerSchema.parse(req.body);
      const user = await authService.register(data);

      const { password, ...userWithoutPassword } = user;
      res.status(201).json({ message: 'User registered successfully', user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ errors: error.flatten().fieldErrors });
      } else if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal Server Error' });
      }
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const data = loginSchema.parse(req.body);
      const { user, token } = await authService.login(data);

      const { password, ...userWithoutPassword } = user;
      res.status(200).json({ message: 'Login successful', token, user: userWithoutPassword });
    } catch (error) {
      if (error instanceof z.ZodError) {
         res.status(400).json({ errors: error.flatten().fieldErrors });
      } else if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal Server Error' });
      }
    }
  }
}

export const authController = new AuthController();