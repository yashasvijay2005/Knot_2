import prisma from '../config/prisma';
import { CreateCollegeInput } from '../validators/collegeValidator';

export class CollegeService {
  async createCollege(data: CreateCollegeInput) {
    const existingCollege = await prisma.college.findFirst({
      where: {
        OR: [
          { name: data.name },
          { domain: data.domain }
        ]
      }
    });

    if (existingCollege) {
      throw new Error('College with this name or domain already exists');
    }

    return await prisma.college.create({
      data: {
        name: data.name,
        domain: data.domain,
        address: data.address,
        city: data.city,
        state: data.state,
        country: data.country,
      },
    });
  }

  async getAllColleges() {
    return await prisma.college.findMany();
  }

  async getCollegeById(id: string) {
    const college = await prisma.college.findUnique({
      where: { id },
    });

    if (!college) {
      throw new Error('College not found');
    }

    return college;
  }
}

export const collegeService = new CollegeService();
