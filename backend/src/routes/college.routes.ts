import { Router } from 'express';
import { registerCollege, verifyCollege } from '../controllers/college.controller';
import { requireAuth, requireRole } from '../middleware/auth.middleware';

const router = Router();

// Assuming registerCollege is public for onboarding
router.post('/register', registerCollege);

// Only SUPER_ADMIN can verify a college
router.put('/:id/verify', requireAuth, requireRole(['SUPER_ADMIN']), verifyCollege);

export default router;
