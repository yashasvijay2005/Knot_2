import { Request, Response } from 'express';
import { collegeService } from '../services/college.service';
import { createCollegeSchema } from '../validators/college.validator';
import { z } from 'zod';

export class CollegeController {
  async createCollege(req: Request, res: Response): Promise<void> {
    try {
      const validatedData = createCollegeSchema.parse(req.body);
      const result = await collegeService.createCollege(validatedData);
      res.status(201).json(result);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.issues });
        return;
      }
      res.status(400).json({ error: error.message || 'Failed to create college' });
    }
  }

  async getAllColleges(req: Request, res: Response): Promise<void> {
    try {
      const colleges = await collegeService.getAllColleges();
      res.status(200).json(colleges);
    } catch (error: any) {
      res.status(500).json({ error: 'Failed to retrieve colleges' });
    }
  }

  async getCollegeById(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id;
      const college = await collegeService.getCollegeById(id as string);
      res.status(200).json(college);
    } catch (error: any) {
      res.status(404).json({ error: error.message || 'College not found' });
    }
  }
}

export const collegeController = new CollegeController();
