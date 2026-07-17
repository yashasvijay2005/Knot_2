import { User } from '@prisma/client';
import prisma from '../config/prisma';
import { RegisterInput } from '../validators/auth.validator';

export class AuthRepository {
  async findUserByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
      include: { role: true, college: true },
    });
  }

  async createUser(data: RegisterInput & { passwordHash: string; roleId: string }): Promise<User> {
    return prisma.user.create({
      data: {
        email: data.email,
        password: data.passwordHash,
        name: data.name,
        roleId: data.roleId,
        collegeId: data.collegeId,
      },
      include: { role: true, college: true },
    });
  }

  async getRoleByName(name: string) {
    return prisma.role.findUnique({
      where: { name }
    })
  }
}

export const authRepository = new AuthRepository();