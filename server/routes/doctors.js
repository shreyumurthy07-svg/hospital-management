import { Router } from 'express';
import {
  getDoctors,
  getDoctorById,
  updateDoctorProfile,
  updateAvailability,
} from '../controllers/doctorController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleCheck.js';

const router = Router();

router.get('/', getDoctors);
router.get('/:id', getDoctorById);
router.put('/profile', authenticateToken, requireRole('doctor'), updateDoctorProfile);
router.put('/availability', authenticateToken, requireRole('doctor'), updateAvailability);

export default router;

