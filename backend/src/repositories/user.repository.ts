import prisma from '../config/prisma';
import { RegisterInput } from '../validators/auth.validator';
import { Role } from '@prisma/client';

export const userRepository = {
  async createUser(data: RegisterInput, role: Role = Role.STUDENT) {
    return prisma.user.create({
      data: {
        email: data.email,
        password: data.password,
        name: data.name,
        role: role,
      },
    });
  },

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: { college: true },
    });
  },

  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      include: { college: true },
    });
  },
};
