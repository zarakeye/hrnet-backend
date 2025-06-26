// Fichier: src/routes/auth.routes.ts
import { Router } from 'express';
import { register, login } from '../controllers/auth.controller';

const router = Router();
router.post('/register', register);
router.post('/login', login);
router.get("/test", (req, res) => {
  res.send("Register route is alive!");
});

export default router;
