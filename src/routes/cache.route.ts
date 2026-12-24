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

// Les routes fixes avant « /:key », qui sinon les capturerait (« cleanup » pris pour une clé).
router.get('/cleanup', cleanupCache);
router.get('/health', healthCheck);
router.get('/:key', getCache);
router.post('/:key', setCache);
router.delete('/:key', deleteCache);

export default router;