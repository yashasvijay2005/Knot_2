import prisma from '../config/prisma';
import { Prisma } from '@prisma/client';

export const roleRepository = {
  async findByName(name: string) {
    return prisma.role.findUnique({
      where: { name },
    });
  },

  async create(data: Prisma.RoleCreateInput) {
    return prisma.role.create({
      data,
    });
  },
};
