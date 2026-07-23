import prisma from '../config/prisma';
import { CreateCollegeInput, UpdateCollegeInput } from '../validators/college.validator';

export const collegeRepository = {
  async createCollege(data: CreateCollegeInput) {
    return prisma.college.create({
      data,
    });
  },

  async findById(id: string) {
    return prisma.college.findUnique({
      where: { id },
    });
  },

  async findByDomain(domain: string) {
    return prisma.college.findUnique({
      where: { domain },
    });
  },

  async findAll() {
    return prisma.college.findMany();
  },

  async updateCollege(id: string, data: UpdateCollegeInput) {
    return prisma.college.update({
      where: { id },
      data,
    });
  },

  async deleteCollege(id: string) {
    return prisma.college.delete({
      where: { id },
    });
  },

  async verifyCollege(id: string) {
      return prisma.college.update({
          where: { id },
          data: { isVerified: true }
      });
  }
};
