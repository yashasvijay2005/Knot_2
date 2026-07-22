import { Router } from 'express';
import { collegeController } from '../controllers/collegeController';
import { requireAuth, requireRole } from '../middleware/auth';
import { Role } from '@prisma/client';

const router = Router();

// Only SUPER_ADMIN can create colleges
router.post(
  '/',
  requireAuth,
  requireRole([Role.SUPER_ADMIN]),
  collegeController.createCollege
);

// Any authenticated user can view colleges
router.get(
  '/',
  requireAuth,
  collegeController.getAllColleges
);

router.get(
  '/:id',
  requireAuth,
  collegeController.getCollegeById
);

export default router;
