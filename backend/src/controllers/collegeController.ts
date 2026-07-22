import { Request, Response } from 'express';
import { collegeService } from '../services/collegeService';
import { createCollegeSchema } from '../validators/collegeValidator';
import { z } from 'zod';

export class CollegeController {
  async createCollege(req: Request, res: Response): Promise<void> {
    try {
      const data = createCollegeSchema.parse(req.body);
      const result = await collegeService.createCollege(data);
      res.status(201).json(result);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ errors: error.flatten().fieldErrors });
      } else {
        res.status(400).json({ error: error.message });
      }
    }
  }

  async getAllColleges(req: Request, res: Response): Promise<void> {
    try {
      const result = await collegeService.getAllColleges();
      res.status(200).json(result);
    } catch (error: any) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async getCollegeById(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const result = await collegeService.getCollegeById(id);
      res.status(200).json(result);
    } catch (error: any) {
      if (error.message === 'College not found') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal Server Error' });
      }
    }
  }
}

export const collegeController = new CollegeController();
