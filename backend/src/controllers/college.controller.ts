import { Request, Response } from 'express';
import { z } from 'zod';
import { collegeService } from '../services/college.service';
import { createCollegeSchema } from '../validators/college.validator';

export class CollegeController {
  async registerCollege(req: Request, res: Response) {
    try {
      const validatedData = createCollegeSchema.parse(req.body);
      const college = await collegeService.registerCollege(validatedData);
      res.status(201).json(college);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.flatten().fieldErrors });
      }
      if (error instanceof Error) {
        if (error.message.includes('already registered')) {
          return res.status(409).json({ error: error.message });
        }
        return res.status(500).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async verifyCollege(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const college = await collegeService.verifyCollege(id as string);
      res.status(200).json(college);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === 'College not found') {
          return res.status(404).json({ error: error.message });
        }
        if (error.message === 'College is already verified') {
          return res.status(400).json({ error: error.message });
        }
        return res.status(500).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const collegeController = new CollegeController();
