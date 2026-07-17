import { Request, Response } from 'express';
import { z } from 'zod';
import { collegeService } from '../services/college.service';
import { createCollegeSchema } from '../validators/college.validator';

export class CollegeController {
  async createCollege(req: Request, res: Response): Promise<void> {
    try {
      const data = createCollegeSchema.parse(req.body);
      const college = await collegeService.createCollege(data);

      res.status(201).json({ message: 'College created successfully', college });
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

  async getAllColleges(req: Request, res: Response): Promise<void> {
     try {
        const colleges = await collegeService.getAllColleges();
        res.status(200).json({ colleges });
     } catch(error) {
         res.status(500).json({ error: 'Internal Server Error' });
     }
  }
}

export const collegeController = new CollegeController();