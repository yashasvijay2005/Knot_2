import { Router } from 'express';
import { collegeController } from '../controllers/college.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticate, collegeController.createCollege);
router.get('/', collegeController.getAllColleges);
router.get('/:id', collegeController.getCollegeById);

export default router;
