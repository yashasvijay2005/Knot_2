import { College } from '@prisma/client';
import prisma from '../config/prisma';
import { CreateCollegeInput } from '../validators/college.validator';

export class CollegeRepository {
  async findCollegeByDomain(domain: string): Promise<College | null> {
    return prisma.college.findUnique({
      where: { domain },
    });
  }

  async findCollegeByName(name: string): Promise<College | null> {
    return prisma.college.findUnique({
      where: { name }
    });
  }

  async createCollege(data: CreateCollegeInput): Promise<College> {
    return prisma.college.create({
      data,
    });
  }

  async getAllColleges(): Promise<College[]> {
    return prisma.college.findMany();
  }
}

export const collegeRepository = new CollegeRepository();