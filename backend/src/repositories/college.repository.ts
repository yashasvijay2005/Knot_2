import { College, Prisma } from '@prisma/client';
import prisma from '../config/prisma';

export class CollegeRepository {
  async findByNameOrDomain(name: string, domain: string): Promise<College | null> {
    return prisma.college.findFirst({
      where: {
        OR: [
          { name },
          { domain }
        ]
      }
    });
  }

  async findById(id: string): Promise<College | null> {
    return prisma.college.findUnique({
      where: { id },
      include: {
        departments: true,
        venues: true,
        clubs: true,
      }
    });
  }

  async findAll(): Promise<College[]> {
    return prisma.college.findMany();
  }

  async create(data: Prisma.CollegeCreateInput): Promise<College> {
    return prisma.college.create({
      data,
    });
  }
}

export const collegeRepository = new CollegeRepository();
