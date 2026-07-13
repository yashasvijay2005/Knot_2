import { Request, Response } from 'express';
import { CollegeService } from '../services/college.service';
import { registerCollegeSchema } from '../validators/college.validator';

const collegeService = new CollegeService();

export class CollegeController {
  async registerCollege(req: Request, res: Response) {
    try {
      const validatedData = registerCollegeSchema.parse(req.body);
      const college = await collegeService.registerCollege(validatedData);
      res.status(201).json(college);
    } catch (error: any) {
      if (error.name === 'ZodError') {
         res.status(400).json({ error: error.errors });
         return;
      }
      res.status(400).json({ error: error.message });
    }
  }

  async getColleges(req: Request, res: Response) {
    try {
      const colleges = await collegeService.getColleges();
      res.status(200).json(colleges);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async getCollegeById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const college = await collegeService.getCollegeById(id as string);
      res.status(200).json(college);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }
}
