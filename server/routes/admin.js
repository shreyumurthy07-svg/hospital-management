import { Router } from 'express';
import {
  getStats,
  getPendingDoctors,
  verifyDoctor,
  getAllUsers,
  getAllAppointments,
} from '../controllers/adminController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleCheck.js';

const router = Router();

router.use(authenticateToken);
router.use(requireRole('admin'));

router.get('/stats', getStats);
router.get('/doctors/pending', getPendingDoctors);
router.post('/doctors/:id/verify', verifyDoctor);
router.get('/users', getAllUsers);
router.get('/appointments', getAllAppointments);

export default router;

