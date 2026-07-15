import { Request, Response } from 'express';
import { registerCollegeSchema } from '../validators/college.validator';
import prisma from '../config/prisma';

export const registerCollege = async (req: Request, res: Response) => {
  try {
    const validatedData = registerCollegeSchema.parse(req.body);

    const existingCollege = await prisma.college.findFirst({
      where: {
        OR: [
          { name: validatedData.name },
          { domain: validatedData.domain }
        ]
      }
    });

    if (existingCollege) {
      return res.status(400).json({ error: 'College with this name or domain already exists' });
    }

    const college = await prisma.college.create({
      data: validatedData
    });

    res.status(201).json({ college });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    console.error('College registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyCollege = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const college = await prisma.college.update({
      where: { id: id as string },
      data: { isVerified: true }
    });

    res.status(200).json({ college });
  } catch (error: any) {
    console.error('College verification error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
