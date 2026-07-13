import { Router } from 'express';
import { CollegeController } from '../controllers/college.controller';
import { authenticate, authorizeRole } from '../middleware/auth.middleware';

const router = Router();
const collegeController = new CollegeController();

// Anyone can view colleges
router.get('/', collegeController.getColleges.bind(collegeController));
router.get('/:id', collegeController.getCollegeById.bind(collegeController));

// Only SUPER_ADMIN can register colleges
router.post('/', authenticate, authorizeRole(['SUPER_ADMIN']), collegeController.registerCollege.bind(collegeController));

export default router;
