import { Router } from 'express';
import { collegeController } from '../controllers/college.controller';
import { requireAuth, requireRole } from '../middleware/auth';

const router = Router();

// Only SUPER_ADMIN can register colleges and verify them
router.post('/register', requireAuth, requireRole(['SUPER_ADMIN']), collegeController.registerCollege);
router.post('/:id/verify', requireAuth, requireRole(['SUPER_ADMIN']), collegeController.verifyCollege);

export default router;
