import { Router } from 'express';
import { collegeController } from '../controllers/college.controller';
import { requireAuth, requireRole } from '../middleware/auth.middleware';

const router = Router();

// Only SUPER_ADMIN can create colleges
router.post('/', requireAuth, requireRole(['SUPER_ADMIN']), collegeController.createCollege.bind(collegeController));

// Anyone authenticated can view colleges
router.get('/', requireAuth, collegeController.getAllColleges.bind(collegeController));

export default router;