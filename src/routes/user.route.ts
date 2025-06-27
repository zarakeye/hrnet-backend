// Fichier: src/routes/user.routes.ts
import { Router } from 'express';
import * as controller from '../controllers/employee.controller';

const router = Router();

router.post('/', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

export default router;