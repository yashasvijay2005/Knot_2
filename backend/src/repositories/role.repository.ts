import { Role } from '@prisma/client';
import prisma from '../config/prisma';

export class RoleRepository {
  async findByName(name: string): Promise<Role | null> {
    return prisma.role.findUnique({
      where: { name },
    });
  }
}

export const roleRepository = new RoleRepository();
