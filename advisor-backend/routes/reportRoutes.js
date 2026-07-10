import { Router } from 'express';
import {
  generateReport,
  getReport,
  getUserReports,
  deleteReport,
} from '../controllers/reportController.js';
import { auth } from '../middleware/auth.js';

const router = Router();

router.use(auth);

router.post('/',      generateReport);
router.get('/',       getUserReports);
router.get('/:id',    getReport);
router.delete('/:id', deleteReport);

export default router;
