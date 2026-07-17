import { collegeRepository } from '../repositories/college.repository';
import { CreateCollegeInput } from '../validators/college.validator';

export class CollegeService {
  async createCollege(data: CreateCollegeInput) {
    const existingByDomain = await collegeRepository.findCollegeByDomain(data.domain);
    if (existingByDomain) {
      throw new Error('College with this domain already exists');
    }

    const existingByName = await collegeRepository.findCollegeByName(data.name);
    if (existingByName) {
      throw new Error('College with this name already exists');
    }

    return collegeRepository.createCollege(data);
  }

  async getAllColleges() {
    return collegeRepository.getAllColleges();
  }
}

export const collegeService = new CollegeService();