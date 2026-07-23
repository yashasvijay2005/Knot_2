import { Router } from 'express';
import { collegeController } from '../controllers/college.controller';
import { requireAuth, requireRole } from '../middleware/auth.middleware';
import { Role } from '@prisma/client';

const router = Router();

// Public route to view all verified colleges (could be scoped later)
router.get('/', collegeController.getColleges);
router.get('/:id', collegeController.getCollegeById);

// Protected routes
router.post('/', requireAuth, requireRole([Role.SUPER_ADMIN]), collegeController.createCollege);
router.put('/:id', requireAuth, requireRole([Role.SUPER_ADMIN, Role.COLLEGE_ADMIN]), collegeController.updateCollege);
router.patch('/:id/verify', requireAuth, requireRole([Role.SUPER_ADMIN]), collegeController.verifyCollege);

export default router;
