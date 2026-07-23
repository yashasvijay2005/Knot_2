import { Request, Response } from 'express';
import { z } from 'zod';
import { collegeService } from '../services/college.service';
import { createCollegeValidator, updateCollegeValidator } from '../validators/college.validator';

export const collegeController = {
  async createCollege(req: Request, res: Response) {
    try {
      const input = createCollegeValidator.parse(req.body);
      const college = await collegeService.createCollege(input);
      res.status(201).json({ college });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.flatten().fieldErrors });
      } else if (error.message === 'College with this domain already exists') {
        res.status(409).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  },

  async getColleges(req: Request, res: Response) {
    try {
      const colleges = await collegeService.getColleges();
      res.status(200).json({ colleges });
    } catch (error: any) {
      res.status(500).json({ error: 'Internal server error' });
    }
  },

  async getCollegeById(req: Request, res: Response) {
    try {
      // Cast to string to prevent string | string[] typescript issue
      const id = req.params.id as string;
      const college = await collegeService.getCollegeById(id);
      res.status(200).json({ college });
    } catch (error: any) {
      if (error.message === 'College not found') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  },

  async updateCollege(req: Request, res: Response) {
    try {
      const id = req.params.id as string;
      const input = updateCollegeValidator.parse(req.body);
      const college = await collegeService.updateCollege(id, input);
      res.status(200).json({ college });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: 'Validation failed', details: error.flatten().fieldErrors });
      } else if (error.message === 'College not found') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  },

  async verifyCollege(req: Request, res: Response) {
      try {
          const id = req.params.id as string;
          const college = await collegeService.verifyCollege(id);
          res.status(200).json({ college });
      } catch (error: any) {
          if (error.message === 'College not found') {
            res.status(404).json({ error: error.message });
          } else {
            res.status(500).json({ error: 'Internal server error' });
          }
      }
  }
};
