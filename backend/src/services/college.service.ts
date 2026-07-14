import { collegeRepository } from '../repositories/college.repository';
import { CreateCollegeInput } from '../validators/college.validator';

export class CollegeService {
  async createCollege(data: CreateCollegeInput) {
    const existingCollege = await collegeRepository.findByNameOrDomain(data.name, data.domain);
    if (existingCollege) {
      throw new Error('College with this name or domain already exists');
    }

    const college = await collegeRepository.create({
      name: data.name,
      domain: data.domain,
      address: data.address,
      city: data.city,
      state: data.state,
      country: data.country,
      isVerified: false, // Default to false until verified by super admin
    });

    return college;
  }

  async getAllColleges() {
    return collegeRepository.findAll();
  }

  async getCollegeById(id: string) {
    const college = await collegeRepository.findById(id);
    if (!college) {
      throw new Error('College not found');
    }
    return college;
  }
}

export const collegeService = new CollegeService();
