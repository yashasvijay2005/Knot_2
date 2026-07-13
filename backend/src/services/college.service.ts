import prisma from '../config/db';

export class CollegeService {
  async registerCollege(data: any) {
    const { name, domain, address, city, state, country } = data;

    const existingCollege = await prisma.college.findFirst({
      where: {
        OR: [
          { name },
          { domain }
        ]
      }
    });

    if (existingCollege) {
      throw new Error('College with this name or domain already exists');
    }

    const college = await prisma.college.create({
      data: {
        name,
        domain,
        address,
        city,
        state,
        country,
      },
    });

    return college;
  }

  async getColleges() {
    return prisma.college.findMany();
  }

  async getCollegeById(id: string) {
    const college = await prisma.college.findUnique({
      where: { id }
    });
    if (!college) {
      throw new Error('College not found');
    }
    return college;
  }
}
