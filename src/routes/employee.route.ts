import { Router } from 'express';
import * as controller from '../controllers/employee.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

// Toutes les routes des employés exigent un jeton valide (obtenu par /api/auth/login).
router.use(authenticateToken);

router.post('/new', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

// Nouvelle route pour le timestamp de dernière mise à jour
router.get('/meta/last-update', controller.getLastUpdate);

export default router;