import { collegeRepository } from '../repositories/college.repository';
import { CreateCollegeInput, UpdateCollegeInput } from '../validators/college.validator';

export const collegeService = {
  async createCollege(input: CreateCollegeInput) {
    const existingCollege = await collegeRepository.findByDomain(input.domain);
    if (existingCollege) {
      throw new Error('College with this domain already exists');
    }
    return collegeRepository.createCollege(input);
  },

  async getColleges() {
    return collegeRepository.findAll();
  },

  async getCollegeById(id: string) {
    const college = await collegeRepository.findById(id);
    if (!college) {
      throw new Error('College not found');
    }
    return college;
  },

  async updateCollege(id: string, input: UpdateCollegeInput) {
    const college = await collegeRepository.findById(id);
    if (!college) {
      throw new Error('College not found');
    }
    return collegeRepository.updateCollege(id, input);
  },

  async verifyCollege(id: string) {
    const college = await collegeRepository.findById(id);
    if (!college) {
        throw new Error('College not found');
    }
    return collegeRepository.verifyCollege(id);
  }
};
