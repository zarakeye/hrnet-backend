import { Router } from 'express';
import * as controller from '../controllers/employee.controller';

const router = Router();

router.post('/new', controller.create);
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.patch('/patch/:id', controller.update);
router.delete('/delete/:id', controller.remove);

export default router;