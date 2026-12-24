import { Router } from 'express';
import {
  getCache,
  setCache,
  deleteCache,
  cleanupCache,
  healthCheck
} from '../controllers/cache.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);

router.get('/:key', getCache);
router.post('/:key', setCache);
router.delete('/:key', deleteCache);
router.get('/cleanup', cleanupCache);
router.get('/health', healthCheck);

export default router;