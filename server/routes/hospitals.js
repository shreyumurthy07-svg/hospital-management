import { Router } from 'express';
import {
  getHospitals,
  getHospitalById,
  createHospital,
  updateHospital,
  deleteHospital,
} from '../controllers/hospitalController.js';
import { authenticateToken } from '../middleware/auth.js';
import { requireRole } from '../middleware/roleCheck.js';

const router = Router();

router.get('/', getHospitals);
router.get('/:id', getHospitalById);
router.post('/', authenticateToken, requireRole('admin'), createHospital);
router.put('/:id', authenticateToken, requireRole('admin'), updateHospital);
router.delete('/:id', authenticateToken, requireRole('admin'), deleteHospital);

export default router;

