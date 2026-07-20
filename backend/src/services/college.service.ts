import prisma from '../config/prisma';
import { z } from 'zod';
import { createCollegeSchema } from '../validators/college.validator';

export class CollegeService {
  async registerCollege(data: z.infer<typeof createCollegeSchema>) {
    const { name, domain, address, city, state, country } = data;

    const existingCollege = await prisma.college.findFirst({
      where: {
        OR: [{ name }, { domain }],
      },
    });

    if (existingCollege) {
      if (existingCollege.name === name) throw new Error('College name already registered');
      if (existingCollege.domain === domain) throw new Error('College domain already registered');
    }

    const college = await prisma.college.create({
      data: {
        name,
        domain,
        address,
        city,
        state,
        country,
        isVerified: false, // Default to unverified
      },
    });

    return college;
  }

  async verifyCollege(id: string) {
    const college = await prisma.college.findUnique({ where: { id } });

    if (!college) {
      throw new Error('College not found');
    }

    if (college.isVerified) {
      throw new Error('College is already verified');
    }

    const updatedCollege = await prisma.college.update({
      where: { id },
      data: { isVerified: true },
    });

    return updatedCollege;
  }
}

export const collegeService = new CollegeService();
